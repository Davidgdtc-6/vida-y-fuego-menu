/**
 * Devuelve la URL pública de un archivo de `public/` respetando la base de
 * Vite. Con `base: './'` la web funciona igual en la raíz (preview local) y
 * bajo un subdirectorio (GitHub Pages).
 */
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/'
  const clean = String(path).replace(/^\/+/, '')
  return `${base}${clean}`
}
