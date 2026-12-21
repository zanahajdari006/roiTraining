// One Vite setup for each Session 28 example folder.
// Each npm script picks the folder to serve: npm run context serves context/, and so on.
import { defineConfig } from 'vite';

export default defineConfig({
  // Compile JSX for React 17+, so files don't need to import React
  esbuild: { jsx: 'automatic' },
});
