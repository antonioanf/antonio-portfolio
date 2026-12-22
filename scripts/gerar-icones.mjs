/**
 * Gera favicon, ícones do app e og-image a partir de src/data/simbolo.json.
 * Uso: npm run icones. Depois, aumente o ?v= em index.html e public/manifest.json.
 */
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import wawoff2 from "wawoff2";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const publico = (arquivo) => join(raiz, "public", arquivo);
const { largura, altura, caminho } = JSON.parse(await readFile(join(raiz, "src/data/simbolo.json"), "utf8"));

const FUNDO = "#09090b";
const AZUL = "#2563eb";
const TEXTO = "#fafafa";

/** Símbolo centralizado em um quadrado; `escala` é a fração da largura que ele ocupa. */
function icone(tamanho, escala, raio = 0) {
  const s = (tamanho * escala) / largura;
  const x = (tamanho - largura * s) / 2;
  const y = (tamanho - altura * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}" viewBox="0 0 ${tamanho} ${tamanho}"><rect width="${tamanho}" height="${tamanho}" rx="${raio}" fill="${FUNDO}"/><path fill="${AZUL}" transform="translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${s.toFixed(4)})" d="${caminho}"/></svg>`;
}
const png = (svg) => sharp(Buffer.from(svg)).png().toBuffer();

// Favicons: margem menor, para o símbolo não sumir na aba
await writeFile(publico("favicon.svg"), icone(32, 0.72, 7) + "\n");
const tamanhos = [16, 32, 48];
const imagens = await Promise.all(tamanhos.map((t) => png(icone(t, 0.78, t * 0.2))));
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

// Ícones do app: fundo até a borda (o sistema arredonda) e margem segura maior no maskable
await writeFile(publico("icons/apple-touch-icon.png"), await png(icone(180, 0.56)));
await writeFile(publico("icons/icon-192.png"), await png(icone(192, 0.56)));
await writeFile(publico("icons/icon-512.png"), await png(icone(512, 0.56)));
await writeFile(publico("icons/icon-maskable-512.png"), await png(icone(512, 0.46)));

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
  const simbolo = await png(
    `<svg xmlns="http://www.w3.org/2000/svg" width="264" height="240" viewBox="0 0 ${largura} ${altura}"><path fill="${AZUL}" d="${caminho}"/></svg>`,
  );
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: FUNDO } })
    .composite([
      { input: simbolo, left: 468, top: 130 },
      { input: texto.data, left: Math.round((1200 - texto.info.width) / 2), top: 438 },
    ])
    .png()
    .toFile(publico("og-image.png"));
} finally {
  await rm(pasta, { recursive: true, force: true });
}
console.log("Ícones e og-image gerados em public/.");
