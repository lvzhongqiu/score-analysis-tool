export interface BaseResponse<R = any> {
  code: number;
  data: R;
  message: string;
  status: boolean;
}

export interface ArrayResponse<R = any> {
  pageNo: number;
  pageSize: number;
  records: R[];
  total: number;
}

export type BaseArrayResponse<R> = BaseResponse<ArrayResponse<R>>;
