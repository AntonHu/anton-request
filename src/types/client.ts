import {ClientConfig, RequestConfig} from './base';

export interface AntonHttpClient {
  init: (config: ClientConfig) => void;
  get: (url: string, config?: RequestConfig) => Promise<any>;
  post: (url: string, data?: any, config?: RequestConfig) => Promise<any>;
  put: (url: string, data?: any, config?: RequestConfig) => Promise<any>;
  delete: (url: string, config?: RequestConfig) => Promise<any>;
  patch: (url: string, data?: any, config?: RequestConfig) => Promise<any>;
}
