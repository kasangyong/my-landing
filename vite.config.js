import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages는 https://<user>.github.io/my-landing/ 경로로 서비스되므로 base를 맞춘다.
export default defineConfig({
  plugins: [react()],
  base: '/my-landing/',
})
