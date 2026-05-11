type TAsyncTask<T extends any[], R> = (...args: T) => Promise<R>;
/**
 * 创建一个可取消的异步任务函数
 *
 * 该函数会返回一个新的异步任务函数，当多次调用返回的函数时，前一个未完成的请求会被自动取消，
 * 只有最后一次调用会真正执行并返回结果。
 *
 * @template {any[]} T - 异步任务的参数类型数组
 * @template R - 异步任务的返回结果类型
 *
 * @param {function(...T): Promise<R>} asyncTask - 原始的异步任务函数
 *
 * @returns {function(...T): Promise<R>} 返回一个新的异步任务函数，该函数具有取消前一个调用的能力
 *
 * @example
 * // 创建一个可取消的异步搜索函数
 * const cancelableSearch = createCancelTask(async (query: string) => {
 *   const response = await fetch(`/api/search?q=${query}`);
 *   return response.json();
 * });
 *
 * // 多次调用时，只有最后一次会返回结果
 * cancelableSearch('hello').then(console.log).catch(console.error);
 * cancelableSearch('world').then(console.log).catch(console.error); // 第一个请求会被取消
 *
 * @important
 * **重要提示：** 在 React 组件中使用时，此函数不能直接写在组件内部，否则每次组件渲染都会创建新的实例，
 * 导致状态丢失。应该：
 * 1. 在组件外部定义，或者
 * 2. 使用 useCallback 包裹并添加空依赖数组确保只初始化一次
 *
 * @example
 * // ✅ 正确用法1：在组件外部定义
 * const cancelableFetch = createCancelTask(fetchData);
 *
 * function MyComponent() {
 *   const handleSearch = (query) => {
 *     cancelableFetch(query);
 *   };
 * }
 *
 * @example
 * // ✅ 正确用法2：在组件内部使用 useCallback
 * function MyComponent() {
 *   const cancelableFetch = useCallback(createCancelTask(fetchData), []);
 *
 *   const handleSearch = (query) => {
 *     cancelableFetch(query);
 *   };
 * }
 *
 * @example
 * // ❌ 错误用法：直接写在组件内部
 * function MyComponent() {
 *   // 每次渲染都会创建新的 cancelableFetch，导致前一个请求的取消状态丢失
 *   const cancelableFetch = createCancelTask(fetchData);
 * }
 *
 * @author puta
 * @version 1.0.0
 * @since 2025
 */

const createCancelTask = <T extends any[], R>(asyncTask: TAsyncTask<T, R>) => {
  let cancel = () => {};

  return (...args: T): Promise<R> => {
    return new Promise((resolve, reject) => {
      cancel(); // 清空上一次请求的 resolve 和 reject
      cancel = () => {
        // 将当前请求的 resolve 和 reject 置为空函数
        reject = () => {};
        resolve = () => {};
      };

      asyncTask(...args).then(
        (res) => resolve(res), // 如果请求成功，调用 resolve
        (err) => reject(err), // 如果请求失败，调用 reject
      );
    });
  };
};

export default createCancelTask;
