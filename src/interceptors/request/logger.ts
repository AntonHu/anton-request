import {
  RequestConfig,
  RequestInterceptor,
  LoggerInterceptorConfig,
} from '../../types';
import {BaseRequestInterceptor} from '../base';

/**
 * 创建日志拦截器
 * @param options 选项
 * @returns 日志拦截器
 */
export const createLoggerInterceptor = (
  options: LoggerInterceptorConfig = {}
): RequestInterceptor => {
  const {logger = console, enabled} = options;

  return new BaseRequestInterceptor('logger', (config: RequestConfig) => {
    if (!enabled) {
      return config;
    }

    logger.log('info', 'API Request', {
      method: config.method,
      url: config.url,
      headers: config.headers,
      data: config.data,
      params: config.params,
    });

    return config;
  });
};

export const loggerInterceptor = createLoggerInterceptor();
