import { spawn } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const recent = ([major, minor]) => major > 22 || (major === 22 && minor >= 18);
const version = (text) => text.replace(/^v/, '').split('.').map(Number);

// Si le Node du terminal est trop ancien, chercher une version compatible déjà
// installée avec nvm-windows (dossier NVM_HOME ou %APPDATA%\nvm), sans rien modifier.
function installedNode() {
  const folders = [process.env.NVM_HOME, process.env.APPDATA && join(process.env.APPDATA, 'nvm')];
  const found = [];
  for (const folder of folders.filter(Boolean)) {
    if (!existsSync(folder)) continue;
    for (const name of readdirSync(folder)) {
      const executable = join(folder, name, process.platform === 'win32' ? 'node.exe' : 'bin/node');
      if (/^v\d+\.\d+\.\d+$/.test(name) && recent(version(name)) && existsSync(executable))
        found.push({ name, executable });
    }
  }
  found.sort((a, b) => {
    const [x, y] = [version(a.name), version(b.name)];
    return y[0] - x[0] || y[1] - x[1] || y[2] - x[2];
  });
  return found[0];
}

let node = process.execPath;
if (!recent(version(process.versions.node))) {
  const other = installedNode();
  if (!other) {
    console.error(
      `Node.js ${process.versions.node} est trop ancien : Atelier NSI nécessite Node.js 24 LTS (ou Node 22.18 minimum). Installe-le depuis https://nodejs.org/ puis relance ce fichier.`
    );
    process.exit(1);
  }
  console.log(
    `Node.js ${process.versions.node} est trop ancien ; utilisation de Node.js ${other.name.slice(1)} déjà installé (${other.executable}).`
  );
  node = other.executable;
}
if (!existsSync(resolve(root, 'node_modules/vite/bin/vite.js'))) {
  console.error(
    'Les dépendances ne sont pas installées. Dans ce dossier, lance npm install, puis npm run dev.'
  );
  process.exit(1);
}
const separator = process.platform === 'win32' ? ';' : ':';
const child = spawn(
  node,
  [
    resolve(root, 'node_modules/vite/bin/vite.js'),
    '--host',
    '0.0.0.0',
    '--port',
    '4173',
    '--strictPort'
  ],
  {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, PATH: dirname(node) + separator + process.env.PATH }
  }
);
child.on('exit', (code) => process.exit(code ?? 0));
process.on('SIGINT', () => child.kill('SIGINT'));
