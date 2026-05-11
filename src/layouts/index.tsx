import React, { useEffect, useState } from 'react';
import { Outlet, history, matchPath, useDispatch, useLocation, useParams, useSelector } from 'umi';
import { ConfigProvider, Layout, Menu } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import 'dayjs/locale/zh-cn';
import 'swiper/css';
import 'swiper/css/autoplay';
import empty from '@/assets/images/empty.png';
import { UploadModalProvider } from '@/components/UploadModal';
import Routes from '../../config/routes';
import { Titles } from '../../config/system';
import theme from '../../config/theme';
import BreadCrumb from './breadcrumb';
import styles from './index.less';

const { Header, Content, Sider } = Layout;

const App: React.FC = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const params = useParams();
  const [openKeys, setOpenKeys] = useState<any>([]);
  const [current, setCurrent] = useState<any>([]);
  const [collapsed, setCollapsed] = useState(false);

  const { routes, userInfo } = useSelector((state: { globalModel: any }) => state.globalModel);

  useEffect(() => {
    document.title = Titles.title;
    dispatch({
      type: 'globalModel/initial',
    });
  }, []);

  // 处理菜单默认展开、选中
  useEffect(() => {
    getOpenKeys(location.pathname);
    getCurrentKey(Routes);
  }, [location]);

  // 控制菜单权限，防止输入地址访问
  useEffect(() => {
    // 根据路由，用户判断是否显示菜单
  }, [userInfo, location.pathname]);

  const getOpenKeys = (pathname: string) => {
    const routeSeg = pathname.split('/');
    const keys: string[] = [];
    const loop = () => {
      keys.push(routeSeg.join('/'));
      routeSeg.pop();
      if (routeSeg.length > 1) {
        loop();
      }
    };
    loop();

    setOpenKeys([...new Set([...openKeys, ...keys])]);

    /**
     * 如果存在父级菜单key不包含在子集菜单key中的情况，增加以下逻辑补充处理
     * 例如：父级菜单key为 /prod，子集菜单key为 /product/list
     */

    // const routesMap: any = {};
    // const loopRoutes = (routes: any, parentPaths: any = []) => {
    //   routes.forEach((route: any) => {
    //     if (route.key) {
    //       route.parentPaths = [...parentPaths];
    //       routesMap[route.key] = route;
    //       if (route.children) {
    //         loopRoutes(route.children, [...route.parentPaths, route.key]);
    //       }
    //     }
    //   });
    // };
    // loopRoutes(cloneDeep(routes));

    // const newOpenKeys: string[] = [];
    // keys.forEach((key) => {
    //   const route = routesMap[key];
    //   if (route) {
    //     newOpenKeys.push(...route.parentPaths);
    //   }
    // });

    // setOpenKeys([...new Set([...openKeys, ...newOpenKeys])]);
  };

  const getCurrentKey = (list: any[]) => {
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (item.path === '/*') continue;
      if (item.routes) {
        getCurrentKey(item.routes);
      }
      const match = matchPath(item.path, location.pathname);
      if (match && !item.redirect) {
        let currentKey = item.path;
        if (typeof item.activeMenu === 'function') {
          currentKey = item.activeMenu({
            pathname: location.pathname,
            search: location.search,
            params,
          });
        } else if (item.activeMenu) {
          currentKey = item.activeMenu;
        } else if (item.path.includes('/:')) {
          currentKey = match.pathname;
        }
        setCurrent(currentKey);
      }
    }
  };

  const selectChange = (e: any) => {
    history.push(e.key);
  };

  const openChange = (e: any) => {
    setOpenKeys(e);
  };

  const customizeRenderEmpty = () => (
    <div style={{ textAlign: 'center' }}>
      <img src={empty} width={105} /> <br />
      <p>暂无数据</p>
    </div>
  );

  return (
    <ConfigProvider
      theme={{
        token: theme,
        components: {
          Alert: {
            withDescriptionPadding: '12px 16px',
          },
        },
      }}
      renderEmpty={customizeRenderEmpty}
      locale={zhCN}
    >
      <Layout className={styles.wrapper}>
        <Header className={styles.header}>
          <div className={styles.logo}>
            <span>{Titles.title}</span>
          </div>
          {/* <User /> */}
        </Header>
        <Layout>
          <Sider width={200} collapsedWidth={54} className={styles.sider} collapsed={collapsed}>
            <Menu
              selectedKeys={current}
              openKeys={openKeys}
              onSelect={selectChange}
              onOpenChange={openChange}
              mode="inline"
              items={routes}
            />
            <div className={styles.collapsed}>
              <div
                className={styles.icon}
                onClick={() => {
                  setCollapsed(!collapsed);
                }}
              >
                {!collapsed ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
              </div>
            </div>
          </Sider>
          <Layout className={styles.content} style={{ padding: '0 20px', position: 'relative' }}>
            <BreadCrumb />
            <Content style={{ paddingBottom: '30px' }}>
              {userInfo?.id && (
                <UploadModalProvider>
                  <Outlet />
                </UploadModalProvider>
              )}
            </Content>
          </Layout>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default App;
