import {TokenProvider} from '../types';

/**
 * 单例Token管理器
 */
class TokenManager implements TokenProvider {
  private static instance: TokenManager;
  private tokenKey: string = 'token';

  /**
   * 私有构造函数，防止外部实例化
   */
  private constructor() {}

  /**
   * 使用静态方法获取单例实例
   * @returns 单例实例
   */
  static getInstance(): TokenManager {
    if (!TokenManager.instance) {
      TokenManager.instance = new TokenManager();
    }
    return TokenManager.instance;
  }

  /**
   * 设置token的key
   * @param key token的key
   */
  setTokenKey(key: string): void {
    this.tokenKey = key;
  }

  /**
   * 获取token
   * @returns token
   */
  getToken(): string | null {
    try {
      return localStorage.getItem(this.tokenKey);
    } catch {
      return null;
    }
  }

  /**
   * 设置token
   * @param token token
   */
  setToken(token: string): void {
    try {
      localStorage.setItem(this.tokenKey, token);
    } catch {
      console.warn('Failed to save token to localStorage');
    }
  }

  /**
   * 清除token
   */
  clearToken(): void {
    try {
      localStorage.removeItem(this.tokenKey);
    } catch {
      console.warn('Failed to clear token from localStorage');
    }
  }
}

// 导出单例实例
export const tokenProvider = TokenManager.getInstance();
