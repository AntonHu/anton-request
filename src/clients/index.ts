import axios, {AxiosInstance, InternalAxiosRequestConfig} from 'axios';
import {
  ClientConfig,
  RequestConfig,
  AntonHttpClient as AntonHttpClientInterface,
} from '../types';
import {interceptorManager} from '../managers/interceptor';
import {mergeClientConfig} from '../utils/tools';
import {DEFAULT_CONFIG} from '../constants/config';

class AntonHttpClient implements AntonHttpClientInterface {
  private static instance: AntonHttpClientInterface;
  private client?: AxiosInstance;
  private config: ClientConfig = {};

  /**
   * 私有构造函数，防止外部实例化
   */
  private constructor() {}

  /**
   * 使用静态方法获取单例实例
   * @returns 单例实例
   */
  static getInstance(): AntonHttpClient {
    if (!AntonHttpClient.instance) {
      AntonHttpClient.instance = new AntonHttpClient();
    }
    return AntonHttpClient.instance;
  }

  /**
   * 检查client是否初始化
   * 如果未初始化，会抛出异常并结束当前函数执行
   */
  private checkClient(): void {
    if (!this.client) {
      throw new Error('AntonHttpClient 未初始化');
    }
  }

  /**
   * 初始化客户端
   * @param config 客户端配置
   */
  public init(config: ClientConfig) {
    if (this.client) {
      return;
    }

    // 使用合并函数确保配置正确合并
    this.config = mergeClientConfig(DEFAULT_CONFIG, config);

    // 如果传入了拦截器配置，则配置拦截器
    if (this.config.configureInterceptors) {
      const interceptorConfig = this.config.configureInterceptors;

      if (interceptorConfig.auth) {
        interceptorManager.configureAuth(interceptorConfig.auth);
      }

      if (interceptorConfig.error) {
        interceptorManager.configureError(interceptorConfig.error);
      }

      if (interceptorConfig.format) {
        interceptorManager.configureFormat(interceptorConfig.format);
      }

      if (interceptorConfig.logger) {
        interceptorManager.configureLogger(interceptorConfig.logger);
      }
    }

    this.client = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: this.config.headers,
    });

    this.setupInterceptors();
  }

  /**
   * 设置拦截器
   */
  private setupInterceptors(): void {
    // 请求拦截器
    this.applyRequestInterceptor();

    // 响应拦截器
    this.applyResponseInterceptor();
  }

  /**
   * 应用请求拦截器
   */
  private async applyRequestInterceptor() {
    this.checkClient();
    // 获取单例拦截器实例
    const authInterceptor = interceptorManager.getAuthInterceptor();
    const loggerInterceptor = interceptorManager.getLoggerInterceptor();

    this.client!.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        let modifiedConfig = config as RequestConfig;

        // 应用内置认证拦截器
        modifiedConfig = await authInterceptor.handler(modifiedConfig);

        // 应用内置日志拦截器
        await loggerInterceptor.handler(modifiedConfig);

        // 应用自定义请求拦截器
        if (this.config.requestInterceptors) {
          for (const interceptor of this.config.requestInterceptors) {
            modifiedConfig = await interceptor.handler(modifiedConfig);
          }
        }

        return modifiedConfig as InternalAxiosRequestConfig;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
  }

  /**
   * 应用响应拦截器
   */
  private async applyResponseInterceptor() {
    this.checkClient();
    // 获取单例拦截器实例
    const errorInterceptor = interceptorManager.getErrorInterceptor();
    const formatInterceptor = interceptorManager.getFormatInterceptor();

    this.client!.interceptors.response.use(
      async (response) => {
        let result = response;

        // 应用自定义响应拦截器（最先执行）
        if (this.config.responseInterceptors) {
          for (const interceptor of this.config.responseInterceptors) {
            result = await interceptor.handler(result);
          }
        }

        // 应用内置错误拦截器（处理HTTP错误和业务错误）
        result = await errorInterceptor.handler(result);

        // 最后执行格式化拦截器（可能会改变响应结构）
        result = await formatInterceptor.handler(result);

        return result;
      },
      (error) => {
        // 处理网络错误等
        if (error.response) {
          return errorInterceptor.handler(error.response);
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * 发送自定义请求
   * @param config 请求配置
   * @returns 响应数据
   */
  public request<T = any>(config: RequestConfig): Promise<T> {
    this.checkClient();
    return this.client!.request(config);
  }

  /**
   * 发送GET请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config 请求配置
   * @returns 响应数据
   */
  public get<T = any>(
    url: string,
    params?: any,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.get(url, {params, ...config});
  }

  /**
   * 发送DELETE请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config 请求配置
   * @returns 响应数据
   */
  public delete<T = any>(
    url: string,
    params?: any,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.delete(url, {params, ...config});
  }

  /**
   * 发送POST请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns 响应数据
   */
  public post<T = any>(
    url: string,
    data?: any,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.post(url, data, config);
  }

  /**
   * 发送POST表单请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns 响应数据
   */
  public postForm<T = any>(
    url: string,
    data?: FormData,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.postForm(url, data, config);
  }

  /**
   * 发送PUT请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns 响应数据
   */
  public put<T = any>(
    url: string,
    data?: any,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.put(url, data, config);
  }

  /**
   * 发送PUT表单请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns 响应数据
   */
  public putForm<T = any>(
    url: string,
    data?: FormData,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.putForm(url, data, config);
  }

  /**
   * 发送PATCH请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns 响应数据
   */
  public patch<T = any>(
    url: string,
    data?: any,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.patch(url, data, config);
  }

  /**
   * 发送PATCH表单请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns 响应数据
   */
  public patchForm<T = any>(
    url: string,
    data?: FormData,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.patchForm(url, data, config);
  }

  /**
   * 发送HEAD请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config 请求配置
   * @returns 响应数据
   */
  public head<T = any>(
    url: string,
    params?: any,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.head(url, {params, ...config});
  }

  /**
   * 发送OPTIONS请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config 请求配置
   * @returns 响应数据
   */
  public options<T = any>(
    url: string,
    params?: any,
    config?: RequestConfig
  ): Promise<T> {
    this.checkClient();
    return this.client!.options(url, {params, ...config});
  }
}

export const antonHttpClient = AntonHttpClient.getInstance();
