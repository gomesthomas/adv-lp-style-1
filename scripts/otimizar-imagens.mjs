// Gera versões AVIF/WebP responsivas das fotos do site em public/img
// e grava o manifesto com dimensões em src/site/imagens.json.
// Uso: npm run imagens  (rodar sempre que uma foto original for trocada)
// Os arquivos originais em public/ não são alterados.
import sharp from 'sharp';
import fs from 'node:fs/promises';

const FONTES = [
  { nome: 'hero', arquivo: 'public/hero-image.png', larguras: [480, 720, 960, 1200] },
  { nome: 'livia-louzada', arquivo: 'public/livia_louzada.png', larguras: [400, 600, 800] },
  { nome: 'rayane-de-sousa', arquivo: 'public/rayane_de_sousa.png', larguras: [400, 600, 800] },
  { nome: 'igor-oliveira', arquivo: 'public/igor_oliveira.png', larguras: [400, 600, 800] },
  { nome: 'missao', arquivo: 'public/mission.jpeg', larguras: [400, 596] },
];

await fs.mkdir('public/img', { recursive: true });
const manifesto = {};

for (const f of FONTES) {
  const meta = await sharp(f.arquivo).metadata();
  const larguras = f.larguras.filter((w) => w <= meta.width);
  for (const w of larguras) {
    const base = sharp(f.arquivo).resize({ width: w });
    await base.clone().avif({ quality: 55, effort: 6 }).toFile(`public/img/${f.nome}-${w}.avif`);
    await base.clone().webp({ quality: 78 }).toFile(`public/img/${f.nome}-${w}.webp`);
  }
  manifesto[f.nome] = { largura: meta.width, altura: meta.height, larguras };
  console.log(`${f.nome}: ${meta.width}x${meta.height} -> ${larguras.join(', ')}`);
}

// Imagem de compartilhamento (Open Graph) 1200x630 a partir da foto principal
await sharp('public/hero-image.png')
  .resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile('public/img/og-louzada-sousa.jpg');

await fs.writeFile('src/site/imagens.json', JSON.stringify(manifesto, null, 2) + '\n');
console.log('Manifesto gravado em src/site/imagens.json');
