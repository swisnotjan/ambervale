import { defineConfig } from 'vite'
// The file:// edition ships a single module, including the inline voxel worker.
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1024 } })
