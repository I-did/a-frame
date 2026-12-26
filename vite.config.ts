import { defineConfig } from 'vite';
import injectHTML from 'vite-plugin-html-inject';

export default defineConfig({
  base: '/a-frame/',
  plugins: [injectHTML()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "/src/styles/mixins" as *;\n'
      }
    }
  }
});
