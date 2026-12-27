import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// 使用相对基础路径（base: './'），打包产物部署到任意子路径都能正常加载资源，
// 例如 GitHub Pages 项目站点 https://<用户名>.github.io/my-blog/
// 路由使用 HashRouter，因此刷新页面不会出现 404。
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 2000,
  },
});
