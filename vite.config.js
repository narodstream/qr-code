import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    https:{
      key: 'key.pem',
      cert: 'cert.pem',
    }
  },
  plugins: [react()],
})
