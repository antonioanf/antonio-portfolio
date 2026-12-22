/**
 * Gera favicon, ícones do app e og-image a partir de src/data/logo.json.
 * Uso: npm run icones. Ao mudar o desenho, troque também VERSAO e os nomes em index.html e
 * public/manifest.json: o Android guarda o ícone em cache pelo nome do arquivo.
 */
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import wawoff2 from "wawoff2";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const publico = (arquivo) => join(raiz, "public", arquivo);
const logo = JSON.parse(await readFile(join(raiz, "src/data/logo.json"), "utf8"));

const VERSAO = "v3";
const FUNDO = "#09090b";
const AZUL = "#2563eb";
const TEXTO = "#fafafa";

/** Fundo preto, "AA" branco e barra azul. `escala` reduz só o desenho; `raio` 0 = fundo até a borda. */
function icone(tamanho, escala = 0.8, raio = 14) {
  const margem = (64 * (1 - escala)) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}" viewBox="0 0 64 64"><rect width="64" height="64" rx="${raio}" fill="${FUNDO}"/><g transform="translate(${margem} ${margem}) scale(${escala})"><path fill="#fff" d="${logo.letras}"/><path fill="${AZUL}" d="${logo.barra}"/></g></svg>`;
}
const png = (svg) => sharp(Buffer.from(svg)).png().toBuffer();
const pngOpaco = (svg) => sharp(Buffer.from(svg)).flatten({ background: FUNDO }).png().toBuffer();

// Favicons: fundo com os cantos arredondados
await writeFile(publico("favicon.svg"), icone(64) + "\n");
const tamanhos = [16, 32, 48];
const imagens = await Promise.all(tamanhos.map((t) => png(icone(t))));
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

// Ícones do app: fundo até a borda, sem transparência (o sistema arredonda).
// No maskable, o desenho ocupa menos de 60% da largura.
await writeFile(publico(`icons/apple-touch-icon-${VERSAO}.png`), await pngOpaco(icone(180, 0.68, 0)));
await writeFile(publico(`icons/icon-192-${VERSAO}.png`), await pngOpaco(icone(192, 0.68, 0)));
await writeFile(publico(`icons/icon-512-${VERSAO}.png`), await pngOpaco(icone(512, 0.68, 0)));
await writeFile(publico(`icons/icon-maskable-512-${VERSAO}.png`), await pngOpaco(icone(512, 0.58, 0)));

// og-image: a fonte do site vem em woff2, que o sharp não lê; convertemos para ttf em uma pasta temporária
const pasta = await mkdtemp(join(tmpdir(), "og-"));
try {
  const woff2 = await readFile(
    join(raiz, "node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2"),
  );
  const fontfile = join(pasta, "space-grotesk.ttf");
  await writeFile(fontfile, Buffer.from(await wawoff2.decompress(woff2)));
  const texto = await sharp({
    text: {
      text: `<span foreground="${TEXTO}">Antonio Angelo · Desenvolvedor Web</span>`,
      font: "Space Grotesk Bold 52",
      fontfile,
      rgba: true,
      dpi: 72,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });
  const monograma = await png(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 64 64"><path fill="${TEXTO}" d="${logo.letras}"/><path fill="${AZUL}" d="${logo.barra}"/></svg>`,
  );
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: FUNDO } })
    .composite([
      { input: monograma, left: 440, top: 90 },
      { input: texto.data, left: Math.round((1200 - texto.info.width) / 2), top: 438 },
    ])
    .png()
    .toFile(publico("og-image.png"));
} finally {
  await rm(pasta, { recursive: true, force: true });
}
console.log("Ícones e og-image gerados em public/.");
