import { defineConfig } from 'vite'
// One self-contained module, including Three.js and the voxel worker, lets
// the same game open from file:// without fetching extra scripts.
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1050 } })
