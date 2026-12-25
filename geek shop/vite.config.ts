import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // ou seu framework (vue, svelte, etc.)

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,
    },
  },
})