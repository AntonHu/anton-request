import {AxiosResponse} from 'axios';
import {
  ResponseInterceptor,
  BaseResponse,
  FormatInterceptorConfig,
} from '../../types';
import {BaseResponseInterceptor} from '../base';

/**
 * 创建数据格式化拦截器
 * @param options 选项
 * @returns 数据格式化拦截器
 */
export const createFormatInterceptor = (
  options: FormatInterceptorConfig = {}
): ResponseInterceptor => {
  const {extractData = true, successCode = 200} = options;

  return new BaseResponseInterceptor(
    'format',
    async (response: AxiosResponse) => {
      const {data} = response;

      // 如果响应数据是标准的BaseResponse格式
      if (
        data &&
        typeof data === 'object' &&
        'code' in data &&
        'data' in data
      ) {
        const baseResponse = data as BaseResponse;

        // 如果配置了提取data字段，则返回data部分
        if (extractData && baseResponse.code === successCode) {
          return baseResponse.data;
        }

        return baseResponse;
      }

      // 如果不是标准格式，直接返回数据
      return data;
    }
  );
};
