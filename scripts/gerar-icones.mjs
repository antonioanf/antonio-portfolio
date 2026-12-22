/**
 * Gera favicon, ícones do app e og-image a partir do "A" de src/data/letraA.json (o mesmo da logo e do hero).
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

const letraA = JSON.parse(await readFile(join(raiz, "src/data/letraA.json"), "utf8"));

const VERSAO = "v4";
const FUNDO = "#09090b";
const TEXTO = "#fafafa";
const AZUL = "#2563eb";
const VAO = 24;
const LARGURA = letraA.largura * 2 + VAO;
const SIMBOLO = `<path fill="${TEXTO}" d="${letraA.desenho}"/><path fill="${AZUL}" transform="translate(${letraA.largura + VAO})" d="${letraA.desenho}"/>`;

const svg = (conteudo, tamanho = 64) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}" viewBox="0 0 64 64">${conteudo}</svg>`;
/** Símbolo centralizado, ocupando `parte` da largura do quadrado de 64. */
const centralizado = (parte) => {
  const escala = (64 * parte) / LARGURA;
  return `<g transform="translate(${(64 * (1 - parte)) / 2} ${(64 - letraA.altura * escala) / 2}) scale(${escala})">${SIMBOLO}</g>`;
};
const FAVICON = `<rect width="64" height="64" rx="14" fill="${FUNDO}"/>${centralizado(0.84)}`;
const ICONE = `<rect width="64" height="64" rx="14" fill="${FUNDO}"/>${centralizado(0.72)}`;
// Maskable: fundo até a borda e símbolo em 60% da largura
const MASKABLE = `<rect width="64" height="64" fill="${FUNDO}"/>${centralizado(0.6)}`;
const png = (conteudo, tamanho) => sharp(Buffer.from(svg(conteudo, tamanho))).png().toBuffer();

// Favicons
await writeFile(publico("favicon.svg"), svg(FAVICON) + "\n");
const tamanhos = [16, 32, 48];
const imagens = await Promise.all(tamanhos.map((t) => png(FAVICON, t)));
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

  const ALTURA = 130;
  const LADO = (ALTURA * LARGURA) / letraA.altura;
  const ESPACO = 64;
  const nome = await texto("Antonio Angelo", "Bold 84");
  const cargo = await texto("Desenvolvedor de Software", "Medium 42");
  const simbolo = await sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${LADO}" height="${ALTURA}" viewBox="0 0 ${LARGURA} ${letraA.altura}">${SIMBOLO}</svg>`,
    ),
  )
    .png()
    .toBuffer();
  const esquerda = Math.round((1200 - LADO - ESPACO - Math.max(nome.info.width, cargo.info.width)) / 2);
  const alturaTexto = nome.info.height + 28 + cargo.info.height;
  const topo = Math.round((630 - alturaTexto) / 2);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: FUNDO } })
    .composite([
      { input: simbolo, left: esquerda, top: (630 - ALTURA) / 2 },
      { input: nome.data, left: esquerda + LADO + ESPACO, top: topo },
      { input: cargo.data, left: esquerda + LADO + ESPACO, top: topo + nome.info.height + 28 },
    ])
    .png()
    .toFile(publico("og-image.png"));
} finally {
  await rm(pasta, { recursive: true, force: true });
}
console.log("Ícones e og-image gerados em public/.");
