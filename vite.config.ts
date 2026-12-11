import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build --mode publish` produces one self-contained HTML file (hosted preview).
// Build settings. `vite build --mode publish` bundles everything into one HTML file (used for the hosted preview).
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === 'publish' ? [viteSingleFile()] : [])],
}))
