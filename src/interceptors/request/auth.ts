import {
  RequestConfig,
  RequestInterceptor,
  AuthInterceptorConfig,
} from '../../types';
import {tokenProvider} from '../../managers/token';
import {BaseRequestInterceptor} from '../base';

/**
 * 创建认证拦截器
 * @param options 选项
 * @returns 认证拦截器
 */
export const createAuthInterceptor = (
  options: AuthInterceptorConfig = {}
): RequestInterceptor => {
  const {tokenKey, skipPaths = []} = options;

  // 如果传入了tokenKey，则更新token管理器的key
  if (tokenKey) {
    tokenProvider.setTokenKey(tokenKey);
  }

  // 如果传入了tokenPrefix，则设置token前缀（这里需要tokenProvider支持）
  // 暂时先处理token前缀逻辑

  return new BaseRequestInterceptor('auth', (config: RequestConfig) => {
    // 如果配置了跳过认证，则不添加token
    if (config.skipAuth) {
      return config;
    }

    // 检查是否在跳过路径列表中
    const url = config.url || '';
    const shouldSkip = skipPaths.some((path) => url.includes(path));
    if (shouldSkip) {
      return config;
    }

    // 获取token
    const token = tokenProvider.getToken();
    if (token) {
      // 确保headers对象存在，但不重置它
      if (!config.headers) {
        config.headers = {};
      }
      config.headers.Authorization = token;
    }

    return config;
  });
};
