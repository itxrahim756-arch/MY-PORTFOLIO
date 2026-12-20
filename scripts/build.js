import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(projectRoot, 'dist');

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(path.join(projectRoot, 'index.html'), path.join(outputDir, 'index.html'));
fs.cpSync(path.join(projectRoot, 'src'), path.join(outputDir, 'src'), { recursive: true });

console.log('Built static portfolio into dist/');
