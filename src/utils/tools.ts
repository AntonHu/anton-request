import {ClientConfig} from '../types';

/**
 * 防抖
 * @param fn 函数
 * @param delay 延迟时间
 * @returns 防抖函数
 */
export const debounce = (fn: (...args: any[]) => void, delay: number) => {
  let timer: number | null = null;
  return (...args: any[]) => {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * 合并客户端配置
 * @param defaultConfig 默认配置
 * @param userConfig 用户配置
 * @returns 合并后的配置
 */
export const mergeClientConfig = (
  defaultConfig: ClientConfig,
  userConfig: ClientConfig
): ClientConfig => {
  return {
    ...defaultConfig,
    ...userConfig,
    // 特殊处理headers，确保正确合并
    headers: {
      ...defaultConfig.headers,
      ...userConfig.headers,
    },
  };
};
