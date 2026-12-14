// One Vite setup for every folder in react-hooks.
// Each npm script picks the folder to serve: npm run step1 serves step-1-usestate, and so on.
import { defineConfig } from 'vite';

export default defineConfig({
  // Compile JSX for React 17+, so files don't need to import React
  esbuild: { jsx: 'automatic' },
});
