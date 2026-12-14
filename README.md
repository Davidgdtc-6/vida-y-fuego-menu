# Vida & Fuego · Carta digital

Sitio web de la carta y pedidos para llevar de Vida & Fuego Restóbar.

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

## Verificación

```bash
npm run verify
```

## Sincronización automática con GitHub

El proyecto se sincroniza solo mediante el agente de macOS `com.vidayfuego.autosync`:

- Detecta cambios en el proyecto (incluidos los que llegan por iCloud Drive).
- Espera unos segundos a que termines de editar.
- Compila `dist/`, crea un commit y hace `git push` a `origin/main`.

Los registros están en `~/Library/Logs/vidayfuego-autosync.log`.

## Vista pública

El sitio se publica en GitHub Pages:

**https://davidgdtc-6.github.io/vida-y-fuego-menu/**

Cada vez que el auto-sync detecta cambios, compila `dist/`, hace push a `main`
y publica el resultado en la rama `gh-pages`, que es la que sirve GitHub Pages.
Se mantiene un único commit en `gh-pages` (push forzado) para no acumular el
peso de las imágenes en el historial.

Para una revisión rápida también existe el agente `com.vidayfuego.tunnel`, que
sirve `dist/` en el puerto 4174 y abre un túnel temporal. La URL vigente se
guarda en `~/.config/vidayfuego-public-url.txt` y cambia si el túnel se
reinicia.

## Tipografía

- **Bodoni Moda** para el logo, titulares y acentos serif. Es una Didone de
  alto contraste, mucho más cercana al logotipo original de la marca. Tiene
  licencia SIL Open Font License (uso comercial libre) y una itálica real.
  El `size-adjust` de `src/index.css` ajusta su tamaño aparente al del diseño.
- **Mulish** para textos, etiquetas y controles. Reemplaza a Museo Sans con
  métricas casi idénticas y también es SIL Open Font License.

Las fuentes están autoalojadas en `public/fonts`. Las licencias están en
`public/fonts/OFL-BodoniModa.txt` y `public/fonts/OFL-Mulish.txt`.
