/**
 * 令牌提供者
 */
export interface TokenProvider {
  getToken: () => string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
  setTokenKey: (key: string) => void;
}
