import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'react-auto-form': path.resolve(__dirname, '../src/index.ts'),
      src: path.resolve(__dirname, '../src'),
    },
    dedupe: ['react', 'react-dom', 'formik'],
  },
  server: {
    fs: {
      // Allow serving files from the library source outside the demo root
      allow: ['..'],
    },
  },
  optimizeDeps: {
    // Pull the library source into the dependency scan so Vite
    // resolves its bare imports (antd, formik, …) from the demo's node_modules
    include: ['antd', 'formik', '@ant-design/icons', 'dayjs', 'lodash', 'classnames'],
  },
});
