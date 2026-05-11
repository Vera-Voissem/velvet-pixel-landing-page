import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * vite.config.js — Build tool configuration
 *
 * Vite is a modern build tool that's much faster than Webpack because it
 * uses native ES modules in development (no bundling needed) and Rollup
 * for optimized production builds. The React plugin adds JSX transformation
 * and React Fast Refresh (instant updates without losing state during dev).
 */
export default defineConfig({
  plugins: [react()],
})
