import {RequestInterceptor, ResponseInterceptor, Interceptor} from '../types';

/**
 * 基础拦截器
 */
export class BaseInterceptor implements Interceptor {
  public name: string;
  public handler: Interceptor['handler'];

  constructor(name: string, handler: Interceptor['handler']) {
    this.name = name;
    this.handler = handler;
  }
}

/**
 * 基础请求拦截器
 */
export class BaseRequestInterceptor implements RequestInterceptor {
  public name: string;
  public handler: RequestInterceptor['handler'];

  constructor(name: string, handler: RequestInterceptor['handler']) {
    this.name = name;
    this.handler = handler;
  }
}

/**
 * 基础响应拦截器
 */
export class BaseResponseInterceptor implements ResponseInterceptor {
  public name: string;
  public handler: ResponseInterceptor['handler'];

  constructor(name: string, handler: ResponseInterceptor['handler']) {
    this.name = name;
    this.handler = handler;
  }
}
