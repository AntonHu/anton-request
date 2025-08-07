import {AxiosResponse} from 'axios';
import {
  ErrorResponse,
  ResponseInterceptor,
  ErrorInterceptorConfig,
} from '../../types';
import {errorCodeManager} from '../../managers/errorCode';
import {tokenProvider} from '../../managers/token';
import {debounce} from '../../utils/tools';
import {BaseResponseInterceptor} from '../base';

/**
 * 创建统一错误拦截器
 * 处理HTTP错误状态码和业务错误码
 * @param options 选项
 * @returns 错误拦截器
 */
export const createErrorInterceptor = (
  options: ErrorInterceptorConfig = {}
): ResponseInterceptor => {
  const {
    successCode = 200,
    errorCodeConfig,
    errorDebounceDelay = 200,
    onUnauthorized,
    onError,
  } = options;

  if (errorCodeConfig?.coverConfig) {
    // 覆盖默认错误码配置
    errorCodeManager.setConfig(errorCodeConfig);
  } else {
    // 添加错误码配置
    errorCodeManager.addConfig(errorCodeConfig);
  }

  /**
   * 401 鉴权错误处理
   * 防抖处理
   */
  const debounceUnauthorized = debounce(() => {
    tokenProvider.clearToken();
    onUnauthorized?.();
  }, errorDebounceDelay);

  /**
   * 错误处理
   * 防抖处理
   */
  const debounceError = debounce((error: ErrorResponse) => {
    onError?.(error);
  }, errorDebounceDelay);

  return new BaseResponseInterceptor('error', (response: AxiosResponse) => {
    const {data, status} = response;

    // 1. 先处理HTTP错误状态码
    if (status >= 400) {
      const errorMessage = errorCodeManager.getErrorMessage(status);

      const error = new Error(errorMessage) as ErrorResponse;
      error.status = status;
      error.response = response;

      // 处理401 HTTP错误
      if (status === 401) {
        debounceUnauthorized();
      }

      debounceError(error);
      throw error;
    }

    // 2. 再处理业务错误码
    if (data && data.code && data.code !== successCode) {
      const errorMessage = errorCodeManager.getErrorMessage(data.code);

      const error = new Error(errorMessage) as ErrorResponse;
      error.code = data.code;
      error.response = response;

      // 处理401业务错误
      if (data.code === 401) {
        debounceUnauthorized();
      }

      debounceError(error);
      throw error;
    }

    // 3. 正常响应，直接返回
    return response;
  });
};
