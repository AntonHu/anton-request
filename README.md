# @anton/request

anton通用HTTP请求库，基于Axios构建，内置鉴权、错误、格式化、日志拦截器，单例模式设计的拦截器管理器、token 管理器、error 管理器等，配置简单，且支持自定义拦截器便捷拓展能力。

## ✨ 核心特性

- 🚀 **基于Axios** - 高性能、稳定的HTTP客户端
- 🤩 **全局单例** - 项目全局唯一客户端实例，一次初始化全局可用，第三方库也可使用
- 🔐 **单例管理器** - 鉴权、拦截器、错误管理器，采用单例模式避免重复创建，统一管理
- 🎯 **内置拦截器** - 内置鉴权、错误、日志、格式化拦截器，轻配置易用、复用
- 🔧 **自定义拦截器** - 通过 `customInterceptor` 创建自定义拦截器
- 🛡️ **定制错误处理** - 支持 HTTP错误 和 业务错误 的定制处理，错误号映射信息等
- 🔐 **可配置鉴权单例** - 通过 tokenProvider 单例维护鉴权令牌，统一 token 的使用入口
- ⚡ **防抖优化** - 错误处理防抖，避免重复错误逻辑，例如同时多个接口错误 toast

## 📦 安装

```bash
 pnpm install anton-request
```

## 🚀 快速开始

### 使用示例

```typescript
import {antonHttpRequest, buildBaseUrl} from '@anton/request';

// 初始化 HTTP 客户端
antonHttpRequest.init({
  baseURL: buildBaseUrl({
    baseURL: 'https://api.shenfu.com',
    prefix: '/api/v1',
  }),
  configureInterceptors: {
    /** 配置鉴权拦截器 */
    auth: {
      // 存储 token 的 key
      tokenKey: 'app_token',
    },
    /** 配置错误拦截器 */
    error: {
      // 错误码配置
      errorCodeConfig: {
        // 自定义业务错误码
        businessErrorMessages: {
          1001: '用户不存在',
          1002: '密码错误',
        },
      },
      // 鉴权失败处理
      onUnauthorized: () => {
        console.log('登录已过期');
        window.location.href = '/login';
      },
      // 错误处理
      onError: (error) => {
        console.log(error.message);
      },
    },
    /** 配置响应格式化拦截器 */
    format: {
      extractData: true,
      successCode: 200,
    },
    /** 配置日志拦截器 */
    logger: {
      enabled: true,
    },
  },
});

// 发送请求
const users = await antonHttpRequest.get('/users');
console.log(users);
```

## 🏗️ 架构设计

### 单例拦截器模式

本库采用单例拦截器模式，确保：

- ✅ **性能优化** - 拦截器只创建一次，避免重复实例化
- ✅ **配置统一** - 所有客户端共享相同的拦截器配置

```typescript
// 拦截器管理器（单例）
class InterceptorManager {
  private static instance: InterceptorManager;
  private authInterceptor: RequestInterceptor;
  private errorInterceptor: ResponseInterceptor;
  private formatInterceptor: ResponseInterceptor;
  private loggerInterceptor: RequestInterceptor;

  // 配置方法
  configureAuth(config: AuthInterceptorConfig): void;
  configureError(config: ErrorInterceptorConfig): void;
  configureFormat(config: FormatInterceptorConfig): void;
  configureLogger(config: LoggerInterceptorConfig): void;
}
```

### 统一配置入口

通过 `configureInterceptors` 参数，在创建客户端时一次性配置所有内置拦截器：

```typescript
antonHttpRequest.init({
  configureInterceptors: {
    auth: {
      /* 认证配置 */
    },
    error: {
      /* 错误处理配置 */
    },
    format: {
      /* 数据格式化配置 */
    },
    logger: {
      /* 日志配置 */
    },
  },
});
```

## 📚 API 参考

### init(config)

创建HTTP客户端实例。

```typescript
interface ClientConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  requestInterceptors?: RequestInterceptor[];
  responseInterceptors?: ResponseInterceptor[];
  configureInterceptors?: InterceptorsConfig;
}
```

### 拦截器配置

#### Auth Interceptor (鉴权拦截器)

```typescript
interface AuthInterceptorConfig {
  tokenKey?: string; // Token在localStorage中的key
  skipPaths?: string[]; // 跳过认证的路径
}
```

#### Error Interceptor (错误拦截器)

```typescript
interface ErrorInterceptorConfig {
  successCode?: number; // 成功状态码，默认200
  errorDebounceDelay?: number; // 防抖延迟，默认200ms
  errorCodeConfig?: ErrorCodeConfig; // 错误码配置
  onUnauthorized?: () => void; // 401错误回调
  onError?: (error: ErrorResponse) => void; // 通用错误回调
}
```

#### Format Interceptor (格式化拦截器)

```typescript
interface FormatInterceptorConfig {
  extractData?: boolean; // 是否提取data字段，默认true
  successCode?: number; // 成功状态码，默认200
}
```

#### Logger Interceptor (日志拦截器)

```typescript
interface LoggerInterceptorConfig {
  enabled?: boolean; // 是否启用日志，默认true
  logger?: Logger; // 自定义日志器
}
```

### 错误码配置

```typescript
interface ErrorCodeConfig {
  businessErrorMessages?: Record<number, string>; // 业务错误码消息
  httpErrorMessages?: Record<number, string>; // HTTP错误码消息
  defaultErrorMessage?: string; // 默认错误消息
}
```

## 🔧 内置功能

### 1. Token管理器

```typescript
// 单例Token管理器
const tokenProvider = TokenManager.getInstance();

// 设置Token Key
tokenProvider.setTokenKey('app_token');

// 获取Token
const token = tokenProvider.getToken();

// 设置Token
tokenProvider.setToken('new_token');

// 清除Token
tokenProvider.clearToken();
```

### 2. 错误码管理器

```typescript
// 单例错误码管理器
const errorCodeManager = ErrorCodeManager.getInstance();

// 设置错误码配置
errorCodeManager.setConfig({
  businessErrorMessages: {
    1001: '用户不存在',
    1002: '密码错误',
  },
  httpErrorMessages: {
    401: '未授权',
    500: '服务器错误',
  },
});

// 获取错误消息
const message = errorCodeManager.getErrorMessage(1001);
```

### 3. URL工具函数

```typescript
import {buildBaseUrl, addQueryParams, addTimestamp} from '@anton/request';

// 构建基础URL
const baseURL = buildBaseUrl({
  baseURL: 'https://api.example.com',
  version: 'v1',
  prefix: 'api',
});

// 添加查询参数
const url = addQueryParams('/users', {
  page: 1,
  size: 10,
});

// 添加时间戳
const urlWithTimestamp = addTimestamp('/users');
```
