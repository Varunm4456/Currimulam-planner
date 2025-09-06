import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/', // ✅ Ensures routes like /topics work in new tabs
  plugins: [react()],
  server: {
    proxy: {
      '/generate-topics': 'http://localhost:5000',
      '/submit': 'http://localhost:5000',
      '/generate-curriculum': 'http://localhost:5000' // Add if used in code
    }
  }
});
