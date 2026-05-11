import { Enum } from 'enum-plus';

export const FileUploadStatusEnum = Enum({
  0: { value: 0, label: '等待上传', color: 'yellow' },
  1: { value: 1, label: '上传中', color: 'blue' },
  2: { value: 2, label: '上传成功', color: 'green' },
  '-1': { value: -1, label: '上传失败', color: 'red' },
} as const);

export const StatusEnum = Enum({
  0: { value: 0, label: '待处理', color: 'yellow' },
  1: { value: 1, label: '已处理', color: 'green' },
} as const);
