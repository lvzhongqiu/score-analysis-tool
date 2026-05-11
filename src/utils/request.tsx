import { NewMessage } from '@/components';
import { CloseCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd';
import { saveAs } from 'file-saver';
import { history } from 'umi';
import { extend } from 'umi-request';

const errorObj: any = {
  10001: '添加失败',
  10002: '删除失败',
  10004: '执行失败',
  10011: '上传失败',
  10012: '录入失败',
  10013: '启用失败',
  10014: '禁用失败',
  30022: '注册失败',
};
const modalOpen = (code: number, message: string) => {
  Modal.confirm({
    title: errorObj[code],
    content: message,
    closable: true,
    keyboard: false,
    footer: null,
    className: 'errorModal',

    icon: (
      <CloseCircleFilled
        style={{
          fontSize: '20px',
          color: '#E34D59',
          position: 'absolute',
          left: 4,
          top: 1,
        }}
      />
    ),
  });
};

const request = extend({
  // timeout: 1000,
  credentials: 'include',
});

// request拦截器, 改变url 或 options.
request.interceptors.request.use((url, options) => {
  const accessToken = window.localStorage.getItem('accessToken') || '';
  const headers = {
    ...options.headers,
    Authorization: `Bearer ${accessToken}`,
  };
  // 根据环境变量动态设置URL前缀
  const apiUrlPrefix = `/api${url}`;

  return {
    url: apiUrlPrefix,
    options: { ...options, headers },
  };
});

// 提前对响应做异常处理
request.interceptors.response.use(async (response: any, options: any) => {
  if (response.status >= 200 && response.status < 300) {
    // 对于返回的blob格式的数据，直接返回response
    if (options.responseType === 'blob') {
      const data = await response.clone().blob();
      if (data.type === 'application/json') {
        const text = await data.text();
        const { message } = JSON.parse(text);
        NewMessage.error(message);
        return;
      }

      if (options.autoSave) {
        let filename = '';
        try {
          filename = response
            .clone()
            .headers.get('content-disposition')
            .split(';')[1]
            .split('=')[1];
          filename = decodeURI(filename);
          filename = filename.replace("utf-8''", '');
        } catch (e) {
          console.log(e);
        }

        saveAs(data, filename);
        return;
      }
      return response.clone();
    }
    const res = await response.clone().json();

    const { code, message } = res;

    if (options.responseType === 'string') {
      return res;
    }

    if (code !== 200) {
      if (errorObj[res.code]) {
        modalOpen(res?.code, message);
      } else {
        message && NewMessage.error(message);
      }
    }

    return {
      ...res,
      msg: message,
      status: code === 200,
    };
  } else {
    const res = await response.clone().json();
    NewMessage.error(res?.message || '系统异常，请联系管理员');
    if (response.status === 401 || response.status === 403) {
      localStorage.clear();
      history.push('/login');
    }
    return {
      msg: res?.message || '系统异常，请联系管理员',
      status: false,
    };
  }
});

export const get = (url: string, params?: any, responseType?: any, autoSave?: boolean) => {
  return request.get(url, { params, responseType, autoSave });
};

export const post = (url: string, params?: any, responseType?: any, autoSave?: boolean) => {
  return request.post(url, {
    data: params,
    headers: { 'Content-Type': 'application/json' },
    responseType,
    autoSave,
  });
};

export const patch = (url: string, params?: any) => {
  return request.patch(url, {
    data: params,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const requestDelete = (url: string, params?: any) => {
  return request.delete(url, {
    data: params,
    headers: { 'Content-Type': 'application/json' },
  });
};

// 上传文件专用
export const requestPostForm = (url: string, params?: any) => {
  return request.post(url, {
    data: params,
    // headers: { 'Content-Type': 'multipart/form-data' },
    // requestType: 'form'
  });
};

export const put = (url: string, params?: any, responseType?: any, autoSave?: boolean) => {
  return request.put(url, {
    data: params,
    headers: { 'Content-Type': 'application/json' },
    responseType,
    autoSave,
  });
};
