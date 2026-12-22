/**
 * Gera favicon, ícones do app e og-image a partir do símbolo da logo (o mesmo de src/components/Logo.tsx).
 * Uso: npm run icones. Ao mudar o desenho, troque também VERSAO e os nomes em index.html e
 * public/manifest.json: o celular guarda o ícone em cache pelo nome do arquivo.
 */
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import wawoff2 from "wawoff2";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const publico = (arquivo) => join(raiz, "public", arquivo);

const VERSAO = "v3";
const FUNDO = "#09090b";
const TEXTO = "#fafafa";
const SIMBOLO = `<path d="M6 52 L18 12 L30 52 M34 52 L46 12 L58 52" stroke="${TEXTO}" stroke-width="6.5" fill="none" stroke-linejoin="miter"/><path d="M10 38 H54" stroke="#2563eb" stroke-width="6.5"/>`;

const svg = (conteudo, tamanho = 64) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}" viewBox="0 0 64 64">${conteudo}</svg>`;
const ICONE = `<rect width="64" height="64" rx="14" fill="${FUNDO}"/><g transform="translate(9.6 9.6) scale(0.7)">${SIMBOLO}</g>`;
// Maskable: fundo até a borda e símbolo centralizado, em menos de 60% da largura
const MASKABLE = `<rect width="64" height="64" fill="${FUNDO}"/><g transform="translate(12.8 15.9) scale(0.6)">${SIMBOLO}</g>`;
const png = (conteudo, tamanho) => sharp(Buffer.from(svg(conteudo, tamanho))).png().toBuffer();

// Favicons
await writeFile(publico("favicon.svg"), svg(ICONE) + "\n");
const tamanhos = [16, 32, 48];
const imagens = await Promise.all(tamanhos.map((t) => png(ICONE, t)));
const cabecalho = Buffer.alloc(6 + 16 * imagens.length);
cabecalho.writeUInt16LE(1, 2);
cabecalho.writeUInt16LE(imagens.length, 4);
let posicao = cabecalho.length;
imagens.forEach((img, i) => {
  const b = 6 + 16 * i;
  cabecalho[b] = cabecalho[b + 1] = tamanhos[i];
  cabecalho.writeUInt16LE(1, b + 4);
  cabecalho.writeUInt16LE(32, b + 6);
  cabecalho.writeUInt32LE(img.length, b + 8);
  cabecalho.writeUInt32LE(posicao, b + 12);
  posicao += img.length;
});
await writeFile(publico("favicon.ico"), Buffer.concat([cabecalho, ...imagens]));

// Ícones do app. O da Apple vai sem transparência: o próprio iOS arredonda.
await writeFile(
  publico(`icons/apple-touch-icon-${VERSAO}.png`),
  await sharp(await png(ICONE, 180)).flatten({ background: FUNDO }).png().toBuffer(),
);
await writeFile(publico(`icons/icon-192-${VERSAO}.png`), await png(ICONE, 192));
await writeFile(publico(`icons/icon-512-${VERSAO}.png`), await png(ICONE, 512));
await writeFile(publico(`icons/icon-maskable-512-${VERSAO}.png`), await png(MASKABLE, 512));

// og-image: a fonte do site vem em woff2, que o sharp não lê; convertemos para ttf em uma pasta temporária
const pasta = await mkdtemp(join(tmpdir(), "og-"));
try {
  const woff2 = await readFile(
    join(raiz, "node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2"),
  );
  const fontfile = join(pasta, "space-grotesk.ttf");
  await writeFile(fontfile, Buffer.from(await wawoff2.decompress(woff2)));
  const texto = (conteudo, fonte) =>
    sharp({
      text: { text: `<span foreground="${TEXTO}">${conteudo}</span>`, font: `Space Grotesk ${fonte}`, fontfile, rgba: true, dpi: 72 },
    })
      .png()
      .toBuffer({ resolveWithObject: true });

  const LADO = 260;
  const VAO = 56;
  const nome = await texto("Antonio Angelo", "Bold 84");
  const cargo = await texto("Desenvolvedor de Software", "Medium 42");
  const esquerda = Math.round((1200 - LADO - VAO - Math.max(nome.info.width, cargo.info.width)) / 2);
  const alturaTexto = nome.info.height + 28 + cargo.info.height;
  const topo = Math.round((630 - alturaTexto) / 2);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: FUNDO } })
    .composite([
      // O símbolo fica um pouco acima do centro no próprio desenho; +21 compensa
      { input: await png(SIMBOLO, LADO), left: esquerda, top: (630 - LADO) / 2 + 21 },
      { input: nome.data, left: esquerda + LADO + VAO, top: topo },
      { input: cargo.data, left: esquerda + LADO + VAO, top: topo + nome.info.height + 28 },
    ])
    .png()
    .toFile(publico("og-image.png"));
} finally {
  await rm(pasta, { recursive: true, force: true });
}
console.log("Ícones e og-image gerados em public/.");
