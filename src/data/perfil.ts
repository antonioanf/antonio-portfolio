/**
 * ============================================================
 *  PERFIL — todo o conteúdo do site fica aqui, em PT e EN.
 *  Edite este arquivo para atualizar textos, projetos e links
 *  sem precisar mexer nos componentes.
 *
 *  Textos traduzidos:  { pt: "...", en: "..." }
 *  Nomes próprios, tecnologias e links: um valor só.
 * ============================================================
 */
import type { Bilingue, Titulo } from "./traducao";

/** Chaves do mapa de ícones em src/components/techIcons.tsx. */
export type TechIcone =
  | "react" | "typescript" | "javascript" | "tailwind" | "vite" | "supabase" | "postgresql"
  | "git" | "github" | "githubactions" | "vercel" | "framer" | "html" | "css" | "godot" | "figma"
  | "nextjs" | "nodejs" | "responsivo";

export interface Tech {
  nome: string | Bilingue;
  icone: TechIcone;
}

export type CanalId = "whatsapp" | "linkedin" | "github" | "email" | "instagram";

/** Chaves do mapa de ícones em src/components/Servicos.tsx. */
export type ServicoIcone = "site" | "painel" | "celular";

export interface Servico {
  icone: ServicoIcone;
  titulo: Bilingue;
  frase: Bilingue;
  tecnologias: Tech[];
}

export interface ItemTrajetoria {
  titulo: Bilingue;
  local?: string | Bilingue;
  periodo: string | Bilingue;
  detalhe?: Bilingue;
}

export interface Projeto {
  id: string;
  titulo: string;
  categoria: Bilingue;
  ano: string;
  /** Curta: cerca de 95 letras. */
  descricao: Bilingue;
  /** No máximo 4. */
  tecnologias: string[];
  /** Caminho a partir de /public. Se o arquivo não existir, aparece o nome do projeto no lugar. */
  imagem: string;
  /** Vazio ("") = link escondido. */
  linkSite: string;
  linkCodigo?: string;
  /** Capturas em molduras de celular, cada uma com seu link; `fundo` é a cor do topo da tela, atrás da "ilha"; `inteira` mostra a captura sem cortar as laterais. Se existir, substitui imagem e linkSite. */
  exemplos?: { rotulo: Bilingue; href: string; imagem: string; fundo: string; inteira?: boolean }[];
  /** false = fica guardado aqui, mas não aparece no site. */
  exibir: boolean;
}

export interface Canal {
  id: CanalId;
  rotulo: string | Bilingue;
  /** Texto exibido. Deixe vazio ("") para esconder o canal. */
  valor: string;
  href: string;
}

const GITHUB_URL = "https://github.com/antonioanf";

const titulo = (pt: Titulo, en: Titulo): Bilingue<Titulo> => ({ pt, en });

/** Faixa de tecnologias (Marquee.tsx): fora do site no momento, guardada caso queira voltar a usar. */
const marquee: Tech[] = [
  { nome: "React", icone: "react" },
  { nome: "TypeScript", icone: "typescript" },
  { nome: "JavaScript", icone: "javascript" },
  { nome: "Tailwind CSS", icone: "tailwind" },
  { nome: "Vite", icone: "vite" },
  { nome: "Supabase", icone: "supabase" },
  { nome: "PostgreSQL", icone: "postgresql" },
  { nome: "Git", icone: "git" },
  { nome: "GitHub", icone: "github" },
  { nome: "GitHub Actions", icone: "githubactions" },
  { nome: "Vercel", icone: "vercel" },
  { nome: "Framer Motion", icone: "framer" },
  { nome: "HTML5", icone: "html" },
  { nome: "CSS3", icone: "css" },
  { nome: "Godot", icone: "godot" },
  { nome: "Figma", icone: "figma" },
];

/** Fileira "Ferramentas que uso", em Serviços. */
const ferramentas: Tech[] = [
  { nome: "React", icone: "react" },
  { nome: "Next.js", icone: "nextjs" },
  { nome: "TypeScript", icone: "typescript" },
  { nome: "JavaScript", icone: "javascript" },
  { nome: "Tailwind CSS", icone: "tailwind" },
  { nome: "Node.js", icone: "nodejs" },
  { nome: "Supabase", icone: "supabase" },
  { nome: "PostgreSQL", icone: "postgresql" },
  { nome: "Git", icone: "git" },
  { nome: "GitHub", icone: "github" },
  { nome: "Vercel", icone: "vercel" },
  { nome: "Figma", icone: "figma" },
];

const listaServicos: Servico[] = [
  {
    icone: "site",
    titulo: { pt: "Sites e landing pages", en: "Websites & landing pages" },
    frase: {
      pt: "Páginas rápidas, responsivas e otimizadas para o Google.",
      en: "Fast, responsive pages optimized for Google.",
    },
    tecnologias: [
      { nome: "React", icone: "react" },
      { nome: "Next.js", icone: "nextjs" },
      { nome: "Tailwind CSS", icone: "tailwind" },
      { nome: "Vercel", icone: "vercel" },
    ],
  },
  {
    icone: "painel",
    titulo: { pt: "Sistemas web", en: "Web systems" },
    frase: {
      pt: "Painéis, cadastros e fluxos sob medida para o seu negócio.",
      en: "Dashboards, records and custom workflows for your business.",
    },
    tecnologias: [
      { nome: "TypeScript", icone: "typescript" },
      { nome: "Supabase", icone: "supabase" },
      { nome: "PostgreSQL", icone: "postgresql" },
      { nome: "Node.js", icone: "nodejs" },
    ],
  },
  {
    icone: "celular",
    titulo: { pt: "Interfaces e experiências", en: "Interfaces & experiences" },
    frase: {
      pt: "Telas modernas, acessíveis e pensadas para quem vai usar.",
      en: "Modern, accessible screens designed for real users.",
    },
    tecnologias: [
      { nome: "Figma", icone: "figma" },
      { nome: "Framer Motion", icone: "framer" },
      { nome: "HTML5", icone: "html" },
      { nome: "CSS3", icone: "css" },
    ],
  },
];

/** Do mais recente para o mais antigo: o primeiro item aparece com o marcador em destaque. */
const trajetoria: ItemTrajetoria[] = [
  {
    titulo: { pt: "Estagiário em Desenvolvimento Web Full Stack", en: "Full Stack Web Development Intern" },
    periodo: "2026",
  },
  {
    titulo: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
    local: "UNIFIP, Patos-PB",
    periodo: "2024–2026",
    detalhe: { pt: "Formado", en: "Graduated" },
  },
  {
    titulo: { pt: "Designer Gráfico", en: "Graphic Designer" },
    local: {
      pt: "Interfaces, identidades visuais e peças digitais",
      en: "Interfaces, visual identities and digital assets",
    },
    periodo: { pt: "3 anos", en: "3 years" },
  },
  {
    titulo: { pt: "Atendimento ao Público", en: "Customer Service" },
    local: {
      pt: "Suporte humanizado e foco na satisfação do usuário",
      en: "People-first support focused on user satisfaction",
    },
    periodo: { pt: "4 anos", en: "4 years" },
  },
  {
    titulo: { pt: "Técnico em Administração", en: "Technical Diploma in Business Administration" },
    local: "EECIT Monsenhor José Sinfronio de Assis Filho",
    periodo: "2021–2023",
  },
];

/** Aparecem nesta ordem os que têm `exibir: true`. */
const projetos: Projeto[] = [
  {
    id: "kler-carvalho",
    titulo: "Sistema Grupo Klér Carvalho",
    categoria: { pt: "Projeto profissional", en: "Client project" },
    ano: "2026",
    descricao: {
      pt: "Site da empresa e área de gestão para um grupo de eventos e premiações.",
      en: "Company website and management area for an events and awards group.",
    },
    tecnologias: ["React", "TypeScript", "Vite", "React Router"],
    imagem: "/assets/KlerCarvalho.png",
    linkSite: "https://grupoklercarvalho.com.br",
    exibir: true,
  },
  {
    id: "cidup",
    titulo: "CIDUP",
    categoria: { pt: "Sistema web", en: "Web system" },
    ano: "2026",
    descricao: {
      pt: "Moradores registram problemas da cidade e acompanham tudo em contato com os órgãos públicos.",
      en: "Residents report city problems and follow them up in touch with public agencies.",
    },
    tecnologias: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    imagem: "/assets/CIDUP.png",
    linkSite: "https://cidup.vercel.app",
    exibir: true,
  },
  {
    id: "convites",
    titulo: "Convites Interativos",
    categoria: { pt: "Projeto criativo", en: "Creative project" },
    ano: "2026",
    descricao: {
      pt: "Convites digitais com animações e confirmação de presença pelo WhatsApp.",
      en: "Digital invitations with animations and RSVP via WhatsApp.",
    },
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "GSAP"],
    imagem: "",
    linkSite: "",
    exemplos: [
      {
        rotulo: { pt: "Borboletas", en: "Butterflies" },
        href: "https://convite-borboleta.vercel.app/",
        imagem: "/assets/ConviteBorboleta.png",
        fundo: "#f6f0f9",
      },
      {
        rotulo: { pt: "Harry Potter", en: "Harry Potter" },
        href: "https://convite-magia.vercel.app/",
        imagem: "/assets/Convites.png",
        fundo: "#09090b",
        inteira: true,
      },
      {
        rotulo: { pt: "Marvel", en: "Marvel" },
        href: "https://convite-marvel.vercel.app/",
        imagem: "/assets/ConviteMarvel.png",
        fundo: "#070910",
      },
    ],
    exibir: true,
  },
  {
    id: "stoqnet",
    titulo: "StoqNET",
    categoria: { pt: "Projeto acadêmico", en: "Academic project" },
    ano: "",
    descricao: { pt: "Controle de estoque e produtos.", en: "Stock and product management." },
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/assets/StoqNET.png",
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: false,
  },
  {
    id: "barbearia",
    titulo: "Barbearia UNIFIP",
    categoria: { pt: "Projeto acadêmico", en: "Academic project" },
    ano: "",
    descricao: { pt: "Agendamento de horários on-line.", en: "Online appointment booking." },
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/assets/BarbeariaUnifip.png",
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: false,
  },
  {
    id: "receitahub",
    titulo: "ReceitaHub",
    categoria: { pt: "Projeto acadêmico", en: "Academic project" },
    ano: "",
    descricao: { pt: "Busca e divulgação de receitas.", en: "Recipe search and sharing." },
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/assets/ReceitaHUB.png",
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: false,
  },
  {
    id: "godot",
    titulo: "Godot Game",
    categoria: { pt: "Projeto acadêmico", en: "Academic project" },
    ano: "",
    descricao: { pt: "Jogo 2D de plataforma.", en: "2D platform game." },
    tecnologias: ["Godot", "GDScript"],
    imagem: "/assets/Godot.png",
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: false,
  },
  {
    id: "ads-website",
    titulo: "ADS Website",
    categoria: { pt: "Projeto acadêmico", en: "Academic project" },
    ano: "",
    descricao: { pt: "Site institucional do curso de ADS.", en: "Website for the ADS degree program." },
    tecnologias: ["HTML", "CSS"],
    imagem: "/assets/SiteADS.png",
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: false,
  },
  {
    id: "todolist",
    titulo: "TodoList",
    categoria: { pt: "Projeto acadêmico", en: "Academic project" },
    ano: "",
    descricao: { pt: "Organizador de tarefas diárias.", en: "Daily task organizer." },
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/assets/TodoList.png",
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: false,
  },
];

const canais: Canal[] = [
  { id: "whatsapp", rotulo: "WhatsApp", valor: "(83) 99806-2018", href: "https://wa.me/5583998062018" },
  { id: "linkedin", rotulo: "LinkedIn", valor: "linkedin.com/in/antonioanf", href: "https://www.linkedin.com/in/antonioanf" },
  { id: "github", rotulo: "GitHub", valor: "github.com/antonioanf", href: GITHUB_URL },
  { id: "email", rotulo: { pt: "E-mail", en: "Email" }, valor: "antonioangelo2703@gmail.com", href: "mailto:antonioangelo2703@gmail.com" },
  // Preencha valor e href para exibir:
  { id: "instagram", rotulo: "Instagram", valor: "", href: "" },
];

export const perfil = {
  nome: "Antonio Angelo",
  /** Usado no título da aba, junto com o nome. */
  cargo: { pt: "Desenvolvedor de Software", en: "Software Developer" },
  /** Meta description (a versão em português também está no index.html). */
  descricaoSite: {
    pt: "Portfólio de Antonio Angelo, desenvolvedor de software. Sites e sistemas sob medida, modernos e fáceis de usar, da ideia à entrega.",
    en: "Portfolio of Antonio Angelo, software developer. Custom websites and systems, modern and easy to use, from idea to delivery.",
  },
  /** Caminho do PDF em /public (ex.: "/curriculo.pdf"). Vazio = botão e link escondidos. */
  curriculo: "",

  /** Menu, rodapé e rótulos das seções. */
  navegacao: [
    { id: "topo", rotulo: { pt: "Início", en: "Home" } },
    { id: "sobre", rotulo: { pt: "Sobre", en: "About" } },
    { id: "servicos", rotulo: { pt: "Serviços", en: "Services" } },
    { id: "projetos", rotulo: { pt: "Projetos", en: "Projects" } },
    { id: "contato", rotulo: { pt: "Contato", en: "Contact" } },
  ],

  hero: {
    local: { pt: "Patos-PB, Brasil", en: "Patos-PB, Brazil" },
    /** A palavra animada fica entre `antes` e `depois` (a ordem muda em inglês). */
    antes: { pt: "Desenvolvedor de", en: "" },
    palavras: { pt: ["software", "sites", "sistemas web", "aplicativos"], en: ["Software", "Web", "Web systems", "App"] },
    depois: { pt: "", en: "developer" },
    frase: {
      pt: "Tecnologia sob medida para o seu negócio crescer e ser encontrado.",
      en: "Tailored technology to help your business grow and be found.",
    },
    verProjetos: { pt: "Ver projetos", en: "See projects" },
    contato: { pt: "Fale comigo", en: "Get in touch" },
  },

  marquee,

  sobre: {
    titulo: titulo(["Código, design", "e gente."], ["Code, design", "and people."]),
    subtitulo: {
      pt: "Transformo ideias em experiências digitais, do conceito à entrega.",
      en: "I turn ideas into digital experiences, from concept to delivery.",
    },
    paragrafos: {
      pt: [
        "Sou desenvolvedor de software, formado em Análise e Desenvolvimento de Sistemas pela UNIFIP. Cuido do seu projeto do início ao fim: da primeira conversa ao site ou sistema no ar.",
        "Antes do código, trabalhei com design gráfico e atendimento ao público. Por isso ouço com atenção e entrego soluções bonitas, claras e fáceis de usar.",
      ],
      en: [
        "I'm a software developer with a degree in Systems Analysis and Development from UNIFIP. I take care of your project from start to finish: from our first chat to a live website or system.",
        "Before that, I worked in graphic design and customer service. That's why I listen carefully and deliver solutions that look good, are clear and easy to use.",
      ],
    },
    numeros: [
      { valor: "ADS", rotulo: { pt: "Formado pela UNIFIP", en: "Degree from UNIFIP" } },
      { valor: "8+", rotulo: { pt: "projetos", en: "projects" } },
      { valor: { pt: "3 anos", en: "3 years" }, rotulo: { pt: "design gráfico", en: "graphic design" } },
      { valor: { pt: "4 anos", en: "4 years" }, rotulo: { pt: "atendimento", en: "customer service" } },
    ],
    trajetoriaTitulo: { pt: "Trajetória", en: "Background" },
    trajetoria,
    baixarCurriculo: { pt: "Baixar currículo (PDF)", en: "Download résumé (PDF)" },
  },

  servicos: {
    titulo: titulo(["O que eu", "desenvolvo."], ["What I", "build."]),
    lista: listaServicos,
    ferramentasTitulo: { pt: "Ferramentas que uso", en: "Tools I use" },
    ferramentas,
  },

  projetos: {
    titulo: titulo(["Trabalhos", "recentes"], ["Recent", "work"]),
    lista: projetos,
    verTodos: { pt: "Ver todos os projetos", en: "View all projects" },
    linkTodos: `${GITHUB_URL}?tab=repositories`,
  },

  contato: {
    titulo: titulo(["Tem um projeto", "em mente?"], ["Have a project", "in mind?"]),
    frase: {
      pt: "Conte o que você precisa e vamos encontrar a melhor solução juntos.",
      en: "Tell me what you need and we'll find the best solution together.",
    },
    escolha: { pt: "Escolha o canal que preferir:", en: "Choose your preferred channel:" },
    canais,
  },

  rodape: {
    titulo: titulo(["Vamos construir", "algo juntos."], ["Let's build", "something together."]),
    frase: {
      pt: "Sites e sistemas feitos para facilitar o seu trabalho e aproximar você dos seus clientes.",
      en: "Websites and systems made to simplify your work and bring you closer to your customers.",
    },
    navegacao: { pt: "Navegação", en: "Navigation" },
    mais: { pt: "Mais", en: "More" },
    curriculo: { pt: "Currículo", en: "Résumé" },
    direitos: {
      pt: "© 2026 Antonio Angelo. Todos os direitos reservados.",
      en: "© 2026 Antonio Angelo. All rights reserved.",
    },
  },

  /** Botões, rótulos e textos lidos por leitores de tela. {nome} é trocado pelo nome do item. */
  ui: {
    pularConteudo: { pt: "Pular para o conteúdo", en: "Skip to content" },
    menuPrincipal: { pt: "Principal", en: "Main" },
    menuRodape: { pt: "Rodapé", en: "Footer" },
    menu: { pt: "Menu", en: "Menu" },
    abrirMenu: { pt: "Abrir menu", en: "Open menu" },
    fecharMenu: { pt: "Fechar menu", en: "Close menu" },
    irAoInicio: { pt: "Antonio Angelo, ir para o início", en: "Antonio Angelo, go to top" },
    /** Sigla do idioma de destino. */
    outroIdioma: { pt: "EN", en: "PT" },
    trocarIdioma: { pt: "EN, mudar o site para inglês", en: "PT, switch the site to Portuguese" },
    temaClaro: { pt: "Ativar tema claro", en: "Switch to light theme" },
    temaEscuro: { pt: "Ativar tema escuro", en: "Switch to dark theme" },
    rolarParaSobre: { pt: "Rolar para a seção Sobre", en: "Scroll to the About section" },
    tecnologiasQueUso: { pt: "Tecnologias que uso", en: "Technologies I use" },
    pausarFaixa: { pt: "Pausar animação das tecnologias", en: "Pause the technologies animation" },
    continuarFaixa: { pt: "Continuar animação das tecnologias", en: "Resume the technologies animation" },
    capturaDe: { pt: "Captura de tela do projeto {nome}", en: "Screenshot of the {nome} project" },
    tecnologias: { pt: "Tecnologias", en: "Technologies" },
    verSite: { pt: "Ver site", en: "View site" },
    codigo: { pt: "Código", en: "Code" },
    abrir: { pt: "Abrir", en: "Open" },
    novaAba: { pt: "(abre em nova aba)", en: "(opens in a new tab)" },
  },
};
