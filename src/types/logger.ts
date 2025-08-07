/**
 * 日志记录器
 */
export interface Logger {
  log: (level: 'info' | 'warn' | 'error', message: string, data?: any) => void;
}
