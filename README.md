# Portfólio · Antonio Angelo

Site pessoal one-page feito com **Vite + React + TypeScript**, **Tailwind CSS v4**, **Framer Motion** e **lucide-react**.

## Rodando localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # gera a versão final em dist/
npm run preview  # testa a versão final localmente
```

## Editando o conteúdo: `src/data/perfil.ts`

**Todo o texto do site está em um único arquivo:** [`src/data/perfil.ts`](src/data/perfil.ts).
Não é preciso mexer nos componentes para atualizar o portfólio.

O site tem dois idiomas. Textos traduzidos são escritos como `{ pt: "...", en: "..." }`: ao mudar um, mude o outro.
Nomes próprios, tecnologias e links têm um valor só.

| O que mudar | Onde, dentro de `perfil` |
| --- | --- |
| Nome e cargo (título da aba) | `nome`, `cargo` |
| Descrição para buscadores | `descricaoSite` (e as tags do `index.html`) |
| Itens do menu | `navegacao` |
| Cargo, palavra animada, frase e links do topo | `hero` |
| Seção Sobre: textos, números e linha do tempo | `sobre` |
| Seção Serviços | `servicos` (cards: lista `listaServicos`; faixa azul: lista `ferramentas`) |
| Projetos | `projetos.lista` (lista `projetos`, na ordem em que aparecem) |
| Botão "Ver todos os projetos" | `projetos.verTodos`, `projetos.linkTodos` |
| Contato | `contato` |
| Rodapé | `rodape` |
| Botões e textos de acessibilidade | `ui` |

### Projetos

Cada projeto tem estes campos:

- `exibir`: `true` mostra no site e `false` esconde (o projeto continua salvo no arquivo).
  Os projetos acadêmicos (StoqNET, Barbearia, ReceitaHub etc.) estão com `exibir: false`.
- `linkSite` / `linkCodigo`: os botões "Ver site" e "Código" só aparecem quando o link está preenchido.
- `tipo`, `ano` e `funcao`: a linha de dados abaixo da descrição.
- `descricao`: curta, até ~95 letras.
- `tecnologias`: no máximo 4.
- `exemplos`: capturas em molduras de celular, cada uma com seu link, no lugar de `imagem` e `linkSite`.
  `fundo` é a cor do topo da tela, atrás da "ilha": use a cor do topo da captura.
  `inteira: true` mostra a captura sem cortar as laterais.

### Contatos

Um canal só aparece com `valor` e `href` preenchidos. O Instagram está vazio, por isso não aparece:

```ts
{ id: "instagram", rotulo: "Instagram", valor: "@seu-usuario", href: "https://instagram.com/seu-usuario" },
```

### Currículo

Coloque o PDF em `public/` (ex.: `public/curriculo.pdf`) e defina `curriculo: "/curriculo.pdf"`.
O botão "Baixar currículo (PDF)" aparece sozinho na seção Sobre, e o link "Currículo", no rodapé.

## Trocando imagens

As imagens ficam em [`public/assets/`](public/assets/) e são referenciadas como `/assets/NomeDoArquivo.png`.

- Para trocar uma imagem, substitua o arquivo **mantendo o mesmo nome**, ou mude o campo `imagem` do projeto.
- **Atenção a maiúsculas/minúsculas:** na Vercel, `StoqNET.png` e `StoqNet.png` são arquivos diferentes.
- Formato ideal: **16:10** para sites (ex.: 1600×1000; no celular as laterais são cortadas para 4:3) e capturas de celular em pé com pelo menos **800 px** de largura.
- Se a imagem não existir, o site mostra o nome do projeto no lugar.

Outros arquivos em `public/`: `favicon.svg`, `favicon.ico`, `icons/` (ícones do app), `og-image.png`
(imagem 1200×630 que aparece ao compartilhar o link), `manifest.json`, `robots.txt` e `sitemap.xml`.

## Logo e ícones

A logo está em `src/data/logo.json` e é a mesma no site, no favicon e nos ícones do app (abaixo de 32px e no favicon, em versão simplificada). Depois de mudar o desenho, rode `npm run icones` para refazer o favicon,
os ícones do app e a `og-image.png`. Troque também `VERSAO` no script e os nomes `-v6` em `index.html` e
`public/manifest.json`: o Android guarda o ícone em cache pelo nome do arquivo.

## Publicando na Vercel

1. Envie o projeto para o GitHub (`git push`).
2. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Vite sozinha. Confira:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**. Cada novo `git push` publica de novo automaticamente.

**Depois do primeiro deploy**, troque `https://antonio-angelo.vercel.app` pelo seu endereço real em
`index.html` (tags `canonical`, `og:url`, `og:image` e `twitter:image`), `public/robots.txt` e `public/sitemap.xml`.

## Estrutura

```
src/
├── data/perfil.ts              ← todo o conteúdo (PT e EN)
├── data/logo.json              ← desenho da logo (site e ícones)
├── data/traducao.ts            ← tipos e função que escolhe o idioma
├── context/LanguageContext.tsx ← idioma atual, salvo no navegador
├── hooks/useTheme.ts           ← tema claro/escuro
├── hooks/useAjusteTexto.ts     ← tamanho do nome no hero
├── components/
│   ├── ui.tsx                  ← Container, Reveal, Secao, TituloDuplo, SectionHeader, Botao
│   ├── Navbar.tsx · Hero.tsx
│   ├── Sobre.tsx · Servicos.tsx · Contato.tsx · Footer.tsx
│   ├── Abaixo.tsx              ← agrupa as seções carregadas sob demanda
│   ├── MenuMobile.tsx          ← menu em tela cheia do celular
│   ├── Logo.tsx                ← dois "A" entrelaçados
│   ├── Marquee.tsx             ← faixa azul "Ferramentas que uso"
│   ├── Aurora.tsx              ← manchas azuis do hero
│   ├── Malha.tsx               ← grade, traços e feixe de luz atrás das seções
│   ├── icons.tsx               ← ícone do GitHub
│   └── projetos/               ← Projetos, ProjetoCard, Carrossel, ImagemProjeto
├── index.css                   ← tema (cores em CSS variables) e efeitos
└── main.tsx · App.tsx
```

As cores dos dois temas estão no topo de `src/index.css` (`:root` = claro, `.dark` = escuro).
A classe `.tema-invertido` (Contato, e a navbar quando está sobre ela) usa o tema oposto, e `.tema-escuro` (rodapé) fica sempre escura.

## Acessibilidade

- Plugin **VLibras** (carregado depois que a página abre, para não atrasar o site).
- Link "Pular para o conteúdo", foco visível, textos alternativos e contraste AA nos dois temas.
- Animações reduzidas automaticamente para quem usa `prefers-reduced-motion`.
