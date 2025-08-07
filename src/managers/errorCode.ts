import {DEFAULT_ERROR_CODE_CONFIG} from '../constants/errorCode';
import {ErrorCodeConfig} from '../types';

/**
 * 单例错误码管理器
 */
class ErrorCodeManager {
  private static instance: ErrorCodeManager;
  private config: ErrorCodeConfig = {...DEFAULT_ERROR_CODE_CONFIG};

  private constructor() {}

  static getInstance(): ErrorCodeManager {
    if (!ErrorCodeManager.instance) {
      ErrorCodeManager.instance = new ErrorCodeManager();
    }
    return ErrorCodeManager.instance;
  }

  /**
   * 设置错误码配置
   */
  setConfig(config?: ErrorCodeConfig): void {
    if (!config) {
      return;
    }
    this.config = {
      ...this.config,
      ...config,
    };
  }

  addConfig(config?: ErrorCodeConfig): void {
    if (!config) {
      return;
    }
    this.addBusinessErrorMessages(config.businessErrorMessages || {});
    this.addHttpErrorMessages(config.httpErrorMessages || {});
    this.config.defaultErrorMessage =
      config.defaultErrorMessage || this.config.defaultErrorMessage;
  }

  /**
   * 获取当前配置
   */
  getConfig(): ErrorCodeConfig {
    return {...this.config};
  }

  /**
   * 获取错误消息
   */
  getErrorMessage(code: number): string {
    const errorConfig = this.config;

    // 优先级：业务错误消息 > HTTP错误消息 > 默认错误消息

    if (errorConfig.businessErrorMessages?.[code]) {
      return errorConfig.businessErrorMessages[code];
    }

    if (errorConfig.httpErrorMessages?.[code]) {
      return errorConfig.httpErrorMessages[code];
    }

    return errorConfig.defaultErrorMessage || '未知错误';
  }

  /**
   * 添加业务错误码
   */
  addBusinessErrorMessages(errorMessages: Record<number, string>): void {
    this.config.businessErrorMessages = {
      ...this.config.businessErrorMessages,
      ...errorMessages,
    };
  }

  /**
   * 添加HTTP错误码
   */
  addHttpErrorMessages(errorMessages: Record<number, string>): void {
    this.config.httpErrorMessages = {
      ...this.config.httpErrorMessages,
      ...errorMessages,
    };
  }

  /**
   * 重置为默认配置
   */
  reset(): void {
    this.config = {...DEFAULT_ERROR_CODE_CONFIG};
  }
}

// 导出单例实例
export const errorCodeManager = ErrorCodeManager.getInstance();
