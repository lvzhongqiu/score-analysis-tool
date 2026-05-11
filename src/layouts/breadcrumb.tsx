import { useMemo } from 'react';
import { history, matchPath, useLocation, useParams } from 'umi';
import { get } from 'lodash';
import back from '@/assets/images/back.png';
import routes from '../../config/routes';
import { IRoute } from '../../config/type';
import styles from './index.less';

// 添加一个辅助函数来匹配 URL
const matchUrl = (pattern: string, url: string) => {
  const [patternPath, patternQuery] = pattern.split('?');
  const [urlPath, urlQuery] = url.split('?');
  // 如果模式中包含查询参数
  if (pattern.includes('?')) {
    // 首先检查路径部分是否匹配
    if (!matchPath(patternPath, urlPath)) {
      return false;
    }

    // 检查查询参数
    const patternParams = new URLSearchParams(patternQuery);
    const urlParams = new URLSearchParams(urlQuery);

    // 检查模式中的所有查询参数是否都存在于 URL 中，并且值相匹配
    for (const [key, value] of patternParams) {
      if (urlParams.get(key) !== value) {
        return false;
      }
    }
    return true;
  }
  // 如果没有查询参数，使用简单的 includes 检查
  return matchPath(patternPath, urlPath);
};

// 递归遍历routes获取breadcrumb配置
const preProcessBreadcrumbs = (_routes: IRoute[]): Record<string, any> => {
  const breadcrumbs: Record<string, any> = {};

  const traverse = (routeList: any[], parentPath = '') => {
    routeList.forEach((route) => {
      if (route.path && route.breadcrumb) {
        const fullPath = route.path.startsWith('/') ? route.path : parentPath + route.path;
        breadcrumbs[fullPath] = route.breadcrumb;
      }

      // 递归处理子路由
      if (route.routes && Array.isArray(route.routes)) {
        const currentPath =
          route.path && !route.path.startsWith('/') ? parentPath + route.path : parentPath;
        traverse(route.routes, currentPath);
      }
    });
  };

  traverse(_routes);
  return breadcrumbs;
};

const routeBreadcrumbs = preProcessBreadcrumbs(routes);

export const getBreadCrumb = (pathname: string, search: string, params: any) => {
  const keys = Object.keys(routeBreadcrumbs);
  const url = pathname + search;
  const _routeBreadcrumbs: typeof routeBreadcrumbs = {};
  keys.forEach((key) => {
    const item = routeBreadcrumbs[key];
    if (typeof item === 'function') _routeBreadcrumbs[key] = item({ pathname, search, params });
    else _routeBreadcrumbs[key] = item;
  });
  const bc = keys
    .filter((pn) => matchUrl(get(_routeBreadcrumbs[pn], 'matchUrl') ?? pn, url))
    .map((pn) => _routeBreadcrumbs[pn]);
  return bc[bc.length - 1];
};

const BreadCrumb = () => {
  const location = useLocation();
  const { pathname, search } = location;

  const params = useParams();

  const breadCrumbs = useMemo(
    () => getBreadCrumb(pathname, search, params),
    [pathname, search, params],
  );

  return breadCrumbs?.label ? (
    <div className={styles.breadCrumbs}>
      {breadCrumbs?.label && (
        <>
          {breadCrumbs?.backIcon && (
            <img
              onClick={() => {
                breadCrumbs?.backUrl ? history.push(breadCrumbs.backUrl) : history.go(-1);
              }}
              src={back}
              alt=""
            />
          )}
          <span>{breadCrumbs?.label}</span>
        </>
      )}
    </div>
  ) : (
    <div style={{ padding: '8px 0' }} />
  );
};

export default BreadCrumb;
