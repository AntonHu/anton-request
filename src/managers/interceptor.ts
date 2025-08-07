import {createAuthInterceptor} from '../interceptors/request/auth';
import {createErrorInterceptor} from '../interceptors/response/error';
import {createFormatInterceptor} from '../interceptors/response/format';
import {createLoggerInterceptor} from '../interceptors/request/logger';
import {
  RequestInterceptor,
  ResponseInterceptor,
  AuthInterceptorConfig,
  ErrorInterceptorConfig,
  FormatInterceptorConfig,
  LoggerInterceptorConfig,
} from '../types';

/**
 * 拦截器管理器 - 单例模式
 * 管理所有内置拦截器的配置和实例
 */
class InterceptorManager {
  private static instance: InterceptorManager;

  // 单例拦截器实例
  private authInterceptor: RequestInterceptor;
  private errorInterceptor: ResponseInterceptor;
  private formatInterceptor: ResponseInterceptor;
  private loggerInterceptor: RequestInterceptor;

  private constructor() {
    // 初始化单例拦截器实例
    this.authInterceptor = createAuthInterceptor();
    this.errorInterceptor = createErrorInterceptor();
    this.formatInterceptor = createFormatInterceptor();
    this.loggerInterceptor = createLoggerInterceptor();
  }

  /**
   * 获取拦截器管理器实例
   */
  static getInstance(): InterceptorManager {
    if (!InterceptorManager.instance) {
      InterceptorManager.instance = new InterceptorManager();
    }
    return InterceptorManager.instance;
  }

  /**
   * 配置认证拦截器
   */
  configureAuth(config: AuthInterceptorConfig): void {
    this.authInterceptor = createAuthInterceptor(config);
  }

  /**
   * 配置错误拦截器
   */
  configureError(config: ErrorInterceptorConfig): void {
    this.errorInterceptor = createErrorInterceptor(config);
  }

  /**
   * 配置格式化拦截器
   */
  configureFormat(config: FormatInterceptorConfig): void {
    this.formatInterceptor = createFormatInterceptor(config);
  }

  /**
   * 配置日志拦截器
   */
  configureLogger(config: LoggerInterceptorConfig): void {
    this.loggerInterceptor = createLoggerInterceptor(config);
  }

  /**
   * 获取认证拦截器
   */
  getAuthInterceptor(): RequestInterceptor {
    return this.authInterceptor;
  }

  /**
   * 获取错误拦截器
   */
  getErrorInterceptor(): ResponseInterceptor {
    return this.errorInterceptor;
  }

  /**
   * 获取格式化拦截器
   */
  getFormatInterceptor(): ResponseInterceptor {
    return this.formatInterceptor;
  }

  /**
   * 获取日志拦截器
   */
  getLoggerInterceptor(): RequestInterceptor {
    return this.loggerInterceptor;
  }

  /**
   * 重置所有拦截器到默认状态
   */
  reset(): void {
    this.authInterceptor = createAuthInterceptor();
    this.errorInterceptor = createErrorInterceptor();
    this.formatInterceptor = createFormatInterceptor();
    this.loggerInterceptor = createLoggerInterceptor();
  }
}

// 导出单例实例
export const interceptorManager = InterceptorManager.getInstance();
