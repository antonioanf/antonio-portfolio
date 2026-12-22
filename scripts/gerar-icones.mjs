/**
 * Gera favicon, ícones do app e og-image a partir da logo em src/data/logo.json (a mesma do site).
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

const logo = JSON.parse(await readFile(join(raiz, "src/data/logo.json"), "utf8"));

const VERSAO = "v6";
const FUNDO = "#09090b";
const TEXTO = "#fafafa";
const AZUL = "#2563eb";

const mascara = (id, recorte) =>
  `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><path d="M0 0H64V64H0Z" fill="#fff"/>${recorte}</mask>`;
/** Símbolo em 64×64, igual ao de src/components/Logo.tsx. `simples`: versão para tamanhos pequenos. */
const simbolo = (simples = false) => {
  const traco = simples ? 7 : 6;
  return [
    mascara("topo", `<path d="${logo.pernaAzul}" stroke="#000" stroke-width="${traco + 5}"/>`),
    simples ? "" : mascara("base", `<path d="${logo.cruzamentoBase}" fill="#000"/>`),
    `<g fill="none" stroke-width="${traco}" stroke-miterlimit="10"><path d="${logo.branco}" stroke="${TEXTO}" mask="url(#topo)"/>`,
    `<path d="${logo.azul}" stroke="${AZUL}"${simples ? "" : ' mask="url(#base)"'}/></g>`,
  ].join("");
};
const svg = (conteudo, tamanho = 64) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}" viewBox="0 0 64 64">${conteudo}</svg>`;
const centralizado = (escala, simples) =>
  `<g transform="translate(${(32 * (1 - escala)).toFixed(2)} ${(32 * (1 - escala)).toFixed(2)}) scale(${escala})">${simbolo(simples)}</g>`;
const icone = (simples) => `<rect width="64" height="64" rx="14" fill="${FUNDO}"/>${centralizado(0.7, simples)}`;
const ICONE = icone(false);
// Maskable: fundo até a borda e símbolo em 60% do centro
const MASKABLE = `<rect width="64" height="64" fill="${FUNDO}"/>${centralizado(0.6)}`;
const png = (conteudo, tamanho) => sharp(Buffer.from(svg(conteudo, tamanho))).png().toBuffer();

// Favicons: versão simplificada
await writeFile(publico("favicon.svg"), svg(icone(true)) + "\n");
const tamanhos = [16, 32, 48];
const imagens = await Promise.all(tamanhos.map((t) => png(icone(true), t)));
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

  const LADO = 280;
  const ESPACO = 48;
  const nome = await texto("Antonio Angelo", "Bold 84");
  const cargo = await texto("Desenvolvedor de Software", "Medium 42");
  const esquerda = Math.round((1200 - LADO - ESPACO - Math.max(nome.info.width, cargo.info.width)) / 2);
  const alturaTexto = nome.info.height + 28 + cargo.info.height;
  const topo = Math.round((630 - alturaTexto) / 2);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: FUNDO } })
    .composite([
      { input: await png(simbolo(), LADO), left: esquerda, top: (630 - LADO) / 2 },
      { input: nome.data, left: esquerda + LADO + ESPACO, top: topo },
      { input: cargo.data, left: esquerda + LADO + ESPACO, top: topo + nome.info.height + 28 },
    ])
    .png()
    .toFile(publico("og-image.png"));
} finally {
  await rm(pasta, { recursive: true, force: true });
}
console.log("Ícones e og-image gerados em public/.");
