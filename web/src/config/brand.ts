/**
 * 面板品牌文案。构建时可通过环境变量覆盖（写入 web/.env.local 或构建命令前缀）：
 *   VITE_APP_NAME=Echo
 *   VITE_APP_SUBTITLE=管理台
 */
export const APP_NAME = import.meta.env.VITE_APP_NAME?.trim() || 'Echo'
export const APP_SUBTITLE = import.meta.env.VITE_APP_SUBTITLE?.trim() || '管理台'
