#!/usr/bin/env node
/**
 * Auto-sync de Vida & Fuego.
 *
 * Vigila el proyecto y, cuando detecta cambios estables (sin ediciones durante
 * unos segundos), compila `dist/`, crea un commit y hace push a GitHub.
 *
 * Pensado para correr como LaunchAgent (ver scripts/com.vidayfuego.autosync.plist).
 */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const ROOT = '/Users/davidgdtc/Documents/Work/VIDA & FUEGO';
const POLL_MS = 4000;
const QUIET_MS = 12000;
const DIST = join(ROOT, 'dist');
const PAGES_DIR = join(homedir(), '.cache', 'vidayfuego-gh-pages');
const PAGES_BRANCH = 'gh-pages';
const PAGES_REMOTE = 'https://github.com/Davidgdtc-6/vida-y-fuego-menu.git';
const CREDENTIALS = join(homedir(), '.config', 'vidayfuego-git-credentials');

let lastSignature = '';
let lastChangeAt = 0;
let syncing = false;

function log(message) {
  console.log(`[${new Date().toISOString()}] ${message}`);
}

function git(args) {
  return spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' });
}

function statusSignature() {
  const result = git(['status', '--porcelain=v1', '-z', '--untracked-files=all']);
  return result.status === 0 ? result.stdout : null;
}

function pagesGit(args) {
  return spawnSync('git', args, { cwd: PAGES_DIR, encoding: 'utf8' });
}

/**
 * Publica `dist/` en la rama `gh-pages`, que GitHub Pages sirve en
 * https://davidgdtc-6.github.io/vida-y-fuego-menu/.
 * Se mantiene un único commit (push forzado) para no acumular imágenes.
 */
function publishPages() {
  if (!existsSync(join(DIST, 'index.html'))) {
    log('No hay dist/ compilado: no se publica en Pages.');
    return;
  }

  mkdirSync(PAGES_DIR, { recursive: true });
  if (!existsSync(join(PAGES_DIR, '.git'))) {
    const init = spawnSync('git', ['init', '-b', PAGES_BRANCH, '-q', PAGES_DIR], { encoding: 'utf8' });
    if (init.status !== 0) {
      log(`No se pudo preparar Pages:\n${(init.stderr || init.stdout || '').slice(-2000)}`);
      return;
    }
    pagesGit(['remote', 'add', 'origin', PAGES_REMOTE]);
    pagesGit(['config', 'credential.helper', `store --file=${CREDENTIALS}`]);
  }

  for (const entry of readdirSync(PAGES_DIR)) {
    if (entry !== '.git') rmSync(join(PAGES_DIR, entry), { recursive: true, force: true });
  }
  cpSync(DIST, PAGES_DIR, { recursive: true });
  writeFileSync(join(PAGES_DIR, '.nojekyll'), '');

  pagesGit(['add', '-A']);
  if (pagesGit(['diff', '--cached', '--quiet']).status === 0) {
    log('Pages sin cambios.');
    return;
  }

  const commit = pagesGit(['commit', '-m', 'Publicar carta digital']);
  if (commit.status !== 0) {
    log(`Commit de Pages falló:\n${(commit.stderr || commit.stdout || '').slice(-2000)}`);
    return;
  }

  const push = pagesGit(['push', '--force', 'origin', PAGES_BRANCH]);
  if (push.status !== 0) {
    log(`Push a Pages falló:\n${(push.stderr || push.stdout || '').slice(-2000)}`);
  } else {
    log('Publicado en GitHub Pages.');
  }
}

async function sync() {
  syncing = true;
  try {
    log('Cambios estables: compilando dist…');
    const build = spawnSync('npm', ['run', 'build'], {
      cwd: ROOT,
      encoding: 'utf8',
      env: { ...process.env, PATH: `/opt/homebrew/bin:${process.env.PATH ?? '/usr/bin:/bin'}` },
    });
    if (build.status !== 0) {
      log(`Build falló (se conserva el dist anterior):\n${(build.stderr || build.stdout || '').slice(-2000)}`);
    } else {
      log('Build OK.');
    }

    git(['add', '-A']);
    const staged = git(['diff', '--cached', '--quiet']);
    if (staged.status === 0) {
      log('Sin cambios que commitear.');
      return;
    }

    const stamp = new Date().toLocaleString('es-EC', { hour12: false });
    const commit = git(['commit', '-m', `Auto: actualización ${stamp}`]);
    if (commit.status !== 0) {
      log(`Commit falló:\n${(commit.stderr || commit.stdout || '').slice(-2000)}`);
      return;
    }
    log('Commit creado.');

    const push = git(['push', 'origin', 'main']);
    if (push.status !== 0) {
      log(`Push falló (se reintentará al siguiente cambio):\n${(push.stderr || push.stdout || '').slice(-2000)}`);
    } else {
      log('Push a GitHub OK.');
      publishPages();
    }
  } catch (error) {
    log(`Error inesperado: ${error?.stack ?? error}`);
  } finally {
    lastSignature = statusSignature() ?? '';
    lastChangeAt = 0;
    syncing = false;
  }
}

function main() {
  log(`Auto-sync iniciado en ${ROOT}`);
  lastSignature = statusSignature() ?? '';
  lastChangeAt = lastSignature ? Date.now() : 0;

  setInterval(async () => {
    if (syncing) return;
    const signature = statusSignature();
    if (signature === null) return;

    const now = Date.now();
    if (signature !== lastSignature) {
      lastSignature = signature;
      lastChangeAt = signature ? now : 0;
      if (signature) log('Cambio detectado, esperando a que termines de editar…');
      return;
    }

    if (lastChangeAt && now - lastChangeAt >= QUIET_MS) {
      await sync();
    }
  }, POLL_MS);
}

if (process.argv.includes('--publish-pages')) {
  publishPages();
} else {
  main();
}
