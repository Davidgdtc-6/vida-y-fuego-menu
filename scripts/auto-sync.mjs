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

const ROOT = '/Users/davidgdtc/Documents/Work/VIDA & FUEGO';
const POLL_MS = 4000;
const QUIET_MS = 12000;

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

main();
