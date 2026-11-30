import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite builds the site. The two plugins add React support (JSX, fast refresh)
// and Tailwind CSS, which reads the design tokens from src/index.css.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
