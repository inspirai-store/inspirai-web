import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      '/oss-assets': {
        target: 'https://inspirai.oss-ap-southeast-1.aliyuncs.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/oss-assets/, '')
      }
    }
  }
})
