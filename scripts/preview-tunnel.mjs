#!/usr/bin/env node
/**
 * Sirve dist/ en el puerto 4174 (si no está ya servido) y abre un túnel
 * público para ver la carta desde el teléfono.
 *
 * Intenta primero Cloudflare Quick Tunnel; si está limitado (429), usa
 * localhost.run por SSH. Guarda la URL pública vigente en
 * ~/.config/vidayfuego-public-url.txt.
 */
import { spawn, spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';

const PROJECT = '/Users/davidgdtc/Documents/Work/VIDA & FUEGO';
const PORT = 4174;
const URL_FILE = join(homedir(), '.config', 'vidayfuego-public-url.txt');
const URL_PATTERN = /https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:trycloudflare\.com|lhr\.life)/i;

let active = null;
let savedUrl = '';

function log(message) {
  console.log(`[${new Date().toISOString()}] ${message}`);
}

function saveUrl(url) {
  if (url === savedUrl) return;
  savedUrl = url;
  try {
    writeFileSync(URL_FILE, `${url}\n`);
  } catch (error) {
    log(`No se pudo guardar la URL: ${error.message}`);
  }
  log(`URL pública: ${url}`);
}

function portIsOpen() {
  const result = spawnSync('/usr/sbin/lsof', ['-nP', `-iTCP:${PORT}`, '-sTCP:LISTEN'], {
    encoding: 'utf8',
  });
  return result.status === 0 && result.stdout.trim().length > 0;
}

if (!portIsOpen()) {
  log(`Puerto ${PORT} libre: iniciando servidor estático de dist/`);
  const server = spawn(
    '/usr/bin/python3',
    ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', 'dist'],
    { cwd: PROJECT, detached: true, stdio: 'ignore' },
  );
  server.unref();
}

function watchOutput(child, onLine) {
  let buffer = '';
  const handler = (chunk) => {
    buffer += stripVTControlCharacters(chunk.toString());
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) onLine(line.trim());
  };
  child.stdout?.on('data', handler);
  child.stderr?.on('data', handler);
}

function startLocalhostRun() {
  log('Abriendo túnel por localhost.run…');
  const ssh = spawn(
    '/usr/bin/ssh',
    [
      '-o', 'BatchMode=yes',
      '-o', 'StrictHostKeyChecking=accept-new',
      '-o', 'ServerAliveInterval=30',
      '-o', 'ServerAliveCountMax=3',
      '-o', 'ExitOnForwardFailure=yes',
      '-R', `80:127.0.0.1:${PORT}`,
      'nokey@localhost.run',
    ],
    { cwd: PROJECT, stdio: ['ignore', 'pipe', 'pipe'] },
  );
  active = ssh;
  watchOutput(ssh, (line) => {
    const match = line.match(URL_PATTERN);
    if (match) saveUrl(match[0]);
  });
  ssh.on('exit', (code, signal) => {
    log(`localhost.run terminó (code=${code}, signal=${signal ?? 'none'})`);
    if (active !== ssh) return;
    active = null;
    setTimeout(startLocalhostRun, 5000);
  });
}

function startCloudflare() {
  log('Probando túnel de Cloudflare…');
  const cloudflared = spawn(
    '/opt/homebrew/bin/cloudflared',
    ['tunnel', '--url', `http://127.0.0.1:${PORT}`, '--no-autoupdate'],
    { cwd: PROJECT, stdio: ['ignore', 'pipe', 'pipe'] },
  );
  active = cloudflared;
  const startedAt = Date.now();

  watchOutput(cloudflared, (line) => {
    const match = line.match(URL_PATTERN);
    if (match) saveUrl(match[0]);
    if (/provisioning failed|status 429/i.test(line)) {
      log('Cloudflare rechazó el túnel rápido (429).');
    }
  });

  const timeout = setTimeout(() => {
    if (active === cloudflared && !savedUrl) {
      log('Cloudflare no dio una URL a tiempo; cambiando a localhost.run.');
      active = null;
      cloudflared.kill('SIGTERM');
      startLocalhostRun();
    }
  }, 12000);

  cloudflared.on('exit', (code, signal) => {
    clearTimeout(timeout);
    log(`cloudflared terminó (code=${code}, signal=${signal ?? 'none'}) en ${Math.round((Date.now() - startedAt) / 1000)}s`);
    if (active !== cloudflared) return;
    active = null;
    if (savedUrl && Date.now() - startedAt > 30000) {
      startCloudflare();
    } else {
      startLocalhostRun();
    }
  });
}

startCloudflare();

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    active?.kill(signal);
    process.exit(0);
  });
}
