import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/https://github.com/santiago-noe/Login-Register.git/'  // 👈 Aquí pon el nombre de tu repositorio
})
