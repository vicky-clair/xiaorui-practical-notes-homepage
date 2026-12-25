import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

/**
 * Astro 5 混合模式配置：
 * - 默认 `output: 'static'`：首页（/、/en/、/ja/）与隐私页（/privacy）全量静态预渲染，极速直出；
 * - 搭配 `@astrojs/vercel` 适配器：仅声明了 `export const prerender = false` 的私密统计页
 *   （/admin-stats）及统计接口（/api/visit、/api/stats）按需作为 Vercel Serverless Function 运行。
 */
export default defineConfig({
  output: 'static',
  adapter: vercel(),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
