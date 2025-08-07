import {AxiosRequestConfig} from 'axios';
import {
  RequestInterceptor,
  ResponseInterceptor,
  InterceptorsConfig,
} from './interceptor';

/**
 * 客户端配置
 */
export interface ClientConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  requestInterceptors?: RequestInterceptor[];
  responseInterceptors?: ResponseInterceptor[];
  configureInterceptors?: InterceptorsConfig;
}

/**
 * 请求配置
 */
export interface RequestConfig extends AxiosRequestConfig {
  skipAuth?: boolean; // 是否跳过认证
}

/**
 * 基础响应
 */
export interface BaseResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}
