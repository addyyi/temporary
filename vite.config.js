import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Set base to '/temporary/' so assets resolve cleanly on GitHub Pages:
// https://addyyi.github.io/temporary/
export default defineConfig({
  base: '/temporary/',
  plugins: [react()],
});
