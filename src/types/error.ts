import {AxiosResponse} from 'axios';

/**
 * 错误码配置
 */
export interface ErrorCodeConfig {
  /** HTTP状态码错误消息 */
  httpErrorMessages?: Record<number, string>;
  /** 业务错误码消息 */
  businessErrorMessages?: Record<number, string>;
  /** 默认错误消息 */
  defaultErrorMessage?: string;
}

/**
 * 错误响应
 */
export interface ErrorResponse extends Error {
  status: number;
  code: number;
  message: string;
  response: AxiosResponse;
}
