import { defineConfig } from 'vite';
import injectHTML from 'vite-plugin-html-inject';
import { prepositions } from './build/prepositions';

export default defineConfig({
  base: '/a-frame/',
  plugins: [injectHTML(), prepositions()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "/src/styles/mixins" as *;\n'
      }
    }
  }
});
