import {AxiosResponse} from 'axios';
import {RequestConfig} from './base';
import {ErrorCodeConfig, ErrorResponse} from './error';
import {Logger} from './logger';

/**
 * 请求拦截器
 */
export interface RequestInterceptor {
  name: string;
  handler: (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;
}

/**
 * 响应拦截器
 */
export interface ResponseInterceptor {
  name: string;
  handler: (response: AxiosResponse) => any | Promise<any>;
}

/**
 * 拦截器
 */
export interface Interceptor {
  name: string;
  handler: RequestInterceptor['handler'] | ResponseInterceptor['handler'];
}

/**
 * 认证拦截器配置
 */
export interface AuthInterceptorConfig {
  /** token在localStorage中的key */
  tokenKey?: string;
  /** 跳过认证的路径 */
  skipPaths?: string[];
}

/**
 * 错误拦截器配置
 */
export interface ErrorInterceptorConfig {
  /** 错误处理防抖延迟 */
  errorDebounceDelay?: number;
  /** 成功状态码 */
  successCode?: number;
  /** 错误码配置 */
  /** 是否覆盖默认错误码配置 */
  errorCodeConfig?: ErrorCodeConfig & {coverConfig?: boolean};
  /** 鉴权错误处理 */
  onUnauthorized?: () => void;
  /** 错误处理 */
  onError?: (error: ErrorResponse) => void;
}

/**
 * 格式化拦截器配置
 */
export interface FormatInterceptorConfig {
  extractData?: boolean; // 是否提取data字段
  successCode?: number; // 成功状态码
}

/**
 * 日志拦截器配置
 */
export interface LoggerInterceptorConfig {
  logger?: Logger;
  enabled?: boolean;
}

/**
 * 拦截器配置
 */
export interface InterceptorsConfig {
  auth?: AuthInterceptorConfig;
  error?: ErrorInterceptorConfig;
  format?: FormatInterceptorConfig;
  logger?: LoggerInterceptorConfig;
}
