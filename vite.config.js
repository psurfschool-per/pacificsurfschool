import { defineConfig } from 'vite'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

/* Las páginas de public/ (terminos, cambios, privacidad, reclamos) se copian
   tal cual a dist/ y no pasan por el bundler, así que su <link href="/styles.css">
   daría 404 (o el HTML del fallback SPA) en producción. Este plugin copia el
   styles.css de la raíz a dist/ tras el build para que esas páginas carguen
   sus estilos. Fuente única: styles.css en la raíz. */
function copyStylesToDist() {
  return {
    name: 'copy-styles-to-dist',
    closeBundle() {
      const outDir = resolve(process.cwd(), 'dist')
      try {
        copyFileSync(resolve(process.cwd(), 'styles.css'), resolve(outDir, 'styles.css'))
      } catch (e) {
        console.warn('[copy-styles-to-dist] No se pudo copiar styles.css:', e.message)
      }
    }
  }
}

export default defineConfig({
  root: '.',
  publicDir: 'public',
  plugins: [copyStylesToDist()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    minify: 'esbuild',
    rollupOptions: {
      input: {
        main: 'index.html',
        mvba: 'mvba.html',
      },
      output: {
        manualChunks: undefined
      }
    }
  },
  server: {
    port: 3000,
    open: false
  },
  preview: {
    port: 3000,
    host: true
  }
})
