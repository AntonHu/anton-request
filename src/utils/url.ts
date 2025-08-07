export interface URLConfig {
  /**
   * 基础URL
   */
  baseURL: string;
  /**
   * 前缀
   */
  prefix?: string;
}

/**
 * 构建基础URL
 * @param config 配置
 * @returns 基础URL
 */
export const buildBaseURL = (config: URLConfig): string => {
  const {baseURL, prefix} = config;

  if (!prefix) {
    return baseURL;
  }

  // 确保baseURL不以/结尾，如果baseURL是根路由/也去掉
  const normalizedBaseURL = baseURL.endsWith('/')
    ? baseURL.slice(0, -1)
    : baseURL;

  // 确保prefix以/开头
  const normalizedPrefix = prefix.startsWith('/') ? prefix : `/${prefix}`;

  return `${normalizedBaseURL}${normalizedPrefix}`;
};

/**
 * 构建URL
 * @param url 路径
 * @param config 配置
 * @returns 完整URL
 */
export const buildURL = (url: string, config: URLConfig): string => {
  // 如果url以http开头代表是完整的请求路径，则直接返回
  if (url.startsWith('http')) {
    return url;
  }

  const baseURL = buildBaseURL(config);

  // 确保baseURL不以/结尾，如果baseURL是根路由/也去掉
  const normalizedBaseURL = baseURL.endsWith('/')
    ? baseURL.slice(0, -1)
    : baseURL;

  // 确保prefix以/开头
  const normalizedURL = url.startsWith('/') ? url : `/${url}`;

  return `${normalizedBaseURL}${normalizedURL}`;
};

/**
 * 添加查询参数
 * @param url 路径
 * @param params 查询参数
 * @returns 添加查询参数后的路径
 */
export const addQueryParams = (
  url: string,
  params: Record<string, any>
): string => {
  if (!params || Object.keys(params).length === 0) {
    return url;
  }

  const urlObj = new URL(url, window.location.origin);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      urlObj.searchParams.append(key, String(value));
    }
  });

  return urlObj.pathname + urlObj.search;
};

/**
 * 添加时间戳
 * @param url 路径
 * @returns 添加时间戳后的路径
 */
export const addTimestamp = (url: string): string => {
  return addQueryParams(url, {t: Date.now()});
};
