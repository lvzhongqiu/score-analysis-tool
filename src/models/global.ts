import { routes } from '@/layouts/routes';
import { getCurrentUser } from '@/services';
import { cloneDeep } from 'lodash';

const globalModel = {
  namespace: 'globalModel',
  state: {
    // 登录账户信息
    userInfo: {},

    // 菜单
    routes: [],
  },
  effects: {
    *initial(_action: any, { put }: any) {
      yield put({ type: 'getUserInfo' });
    },

    *removeUserInfo(_action: any, { put }: any) {
      yield put({ type: 'saveData', payload: { userInfo: {} } });
    },

    // 获取个人信息
    *getUserInfo(_action: any, { call, put }: any) {
      const { data, code } = yield call(getCurrentUser);
      if (code === 200) {
        localStorage.setItem('userInfo', JSON.stringify(data));
        yield put({
          type: 'saveData',
          payload: { userInfo: { ...data } },
        });
        yield put({
          type: 'saveRoutes',
        });
      }
    },
  },
  reducers: {
    saveData(state: any, { payload }: any) {
      return { ...state, ...payload };
    },
    saveRoutes(state: any) {
      const processRoutes = (routes: any[]) => {
        return routes
          .filter((item: any) => {
            if (item.permissions.length) {
              // 根据实际系统逻辑判断
              return true;
            } else {
              return true;
            }
          })
          .map((item: any) => {
            const newItem = {
              ...item,
            };
            if (item.children && item.children.length) {
              newItem.children = processRoutes(item.children); // 递归处理子路由
            }
            return newItem;
          });
      };

      const itemsList = processRoutes(cloneDeep(routes));
      return { ...state, routes: itemsList };
    },
  },
};

export default globalModel;
