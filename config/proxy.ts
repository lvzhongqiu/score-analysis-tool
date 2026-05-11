/**
 * @name 代理的配置
 * @doc https://umijs.org/docs/guides/proxy
 */
const { REACT_APP_ENV } = process.env;
const proxyObj = {
  /**
   * @name 详细的代理配置
   * @doc https://github.com/chimurai/http-proxy-middleware
   */
  dev: {
    // localhost:8000/api/** -> https://preview.pro.ant.design/api/**
    '/api': {
      target: 'http://172.22.50.23',
      changeOrigin: true,
      // pathRewrite: { '^/api': '' },
    },
  },
  test: {
    '/api/': {
      target: 'your pre url',
      changeOrigin: true,
      pathRewrite: { '^': '' },
    },
  },
  pro: {
    '/api/': {
      target: 'your pre url',
      changeOrigin: true,
      pathRewrite: { '^': '' },
    },
  },
};
// @ts-ignore  忽略下面检查
export default proxyObj[REACT_APP_ENV || 'dev'];
