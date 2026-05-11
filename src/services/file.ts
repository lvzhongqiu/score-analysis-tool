import { requestPostForm } from '@/utils/request';

// 文件上传
export const uploadFile = async (data: any) => {
  return requestPostForm(`/file/common/upload`, data);
};
