import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  // 使用相对路径，兼容 GitHub Pages 子路径部署
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    port: 5174,
    open: false
  },
  build: {
    outDir: 'dist',
    // 图片已在 public/ 目录，构建时自动复制到 dist/
    // 启用 gzip 压缩报告
    reportCompressedSize: false,
    // chunk 大小警告阈值
    chunkSizeWarningLimit: 800
  }
})
