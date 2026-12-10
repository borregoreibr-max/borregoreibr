import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/borregoreibr/',
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
})
