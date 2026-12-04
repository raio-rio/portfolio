import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ogSource = await readFile(new URL('../public/og.svg', import.meta.url));
const appleSource = await readFile(
  new URL('../public/apple-touch-icon.svg', import.meta.url),
);

const ogOutput = fileURLToPath(new URL('../public/og.png', import.meta.url));
const appleOutput = fileURLToPath(
  new URL('../public/apple-touch-icon.png', import.meta.url),
);

await sharp(ogSource, { density: 144 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(ogOutput);

await sharp(appleSource, { density: 288 })
  .resize(180, 180)
  .png({ compressionLevel: 9 })
  .toFile(appleOutput);

console.log('Wrote public/og.png and public/apple-touch-icon.png');
