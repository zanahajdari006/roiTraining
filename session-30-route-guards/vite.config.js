// One Vite setup for each Session 30 example folder.
// Each npm script picks the folder to serve: npm run step1 serves step-1-history/, and so on.
import { defineConfig } from 'vite';

export default defineConfig({
  // Compile JSX for React 17+, so files don't need to import React
  esbuild: { jsx: 'automatic' },
});
