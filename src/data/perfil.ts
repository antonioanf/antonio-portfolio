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
  | "nextjs" | "responsivo";

export interface Tech {
  nome: string | Bilingue;
  icone: TechIcone;
}

export type CanalId = "whatsapp" | "linkedin" | "github" | "email" | "instagram";

export interface ItemTrajetoria {
  titulo: Bilingue;
  local?: string | Bilingue;
  periodo: string | Bilingue;
  detalhe?: Bilingue;
}

export interface Projeto {
  id: string;
  titulo: string | Bilingue;
  descricao: Bilingue;
  /** Caminho a partir de /public. Se o arquivo não existir, aparece o nome do projeto no lugar. */
  imagem: string;
  tecnologias: string[];
  /** Vazio ("") = botão escondido. */
  linkSite: string;
  linkCodigo: string;
  /** false = fica guardado aqui, mas não aparece no site. */
  exibir: boolean;
}

export interface ProjetoDestaque extends Projeto {
  categoria: Bilingue;
  contexto: Bilingue;
  ano: string;
  status: "concluido" | "andamento";
  destaques?: Bilingue<string[]>;
  /** Texto da barra do navegador. Padrão: o domínio de linkSite. */
  dominio?: string;
  /** Vários links de demonstração, lado a lado. Se existir, substitui linkSite e imagem. */
  exemplos?: { rotulo: Bilingue; href: string; imagem: string }[];
}

export interface Canal {
  id: CanalId;
  rotulo: string | Bilingue;
  /** Texto exibido. Deixe vazio ("") para esconder o canal. */
  valor: string;
  href: string;
}

const GITHUB_URL = "https://github.com/antoniofilho27032006anf";

const titulo = (pt: Titulo, en: Titulo): Bilingue<Titulo> => ({ pt, en });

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

const stack: Tech[] = [
  { nome: "React", icone: "react" },
  { nome: "Next.js", icone: "nextjs" },
  { nome: "TypeScript", icone: "typescript" },
  { nome: "Tailwind CSS", icone: "tailwind" },
  { nome: { pt: "UI responsiva", en: "Responsive UI" }, icone: "responsivo" },
];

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

const projetosDestaque: ProjetoDestaque[] = [
  {
    id: "kler-carvalho",
    titulo: "Sistema Grupo Klér Carvalho",
    categoria: { pt: "Projeto profissional", en: "Client project" },
    contexto: { pt: "Freelance", en: "Freelance" },
    ano: "2026",
    status: "concluido",
    descricao: {
      pt: "Plataforma web do Grupo Klér Carvalho com site institucional e painel administrativo, desenvolvida como projeto freelance. Participei do ciclo completo: interface, componentes, identidade visual, testes automatizados, integração contínua, documentação e publicação.",
      en: "Web platform for Grupo Klér Carvalho, with a company website and an admin dashboard, built as a freelance project. I took part in the full cycle: interface, components, visual identity, automated tests, continuous integration, documentation and release.",
    },
    destaques: {
      pt: ["Interface responsiva", "Testes automatizados", "CI com GitHub Actions", "Deploy contínuo"],
      en: ["Responsive interface", "Automated tests", "CI with GitHub Actions", "Continuous deployment"],
    },
    tecnologias: ["React", "TypeScript", "Vite", "React Router", "Lucide React"],
    imagem: "/assets/KlerCarvalho.png",
    linkSite: "https://grupoklercarvalho.com.br",
    linkCodigo: "",
    exibir: true,
  },
  {
    id: "cidup",
    titulo: "CIDUP",
    categoria: { pt: "Sistema web", en: "Web system" },
    contexto: { pt: "Em equipe", en: "Team project" },
    ano: "2026",
    status: "andamento",
    descricao: {
      pt: "Projeto acadêmico desenvolvido com foco no registro, gerenciamento e acompanhamento de denúncias urbanas, buscando facilitar a comunicação entre cidadãos e órgãos responsáveis pela resolução de problemas na cidade. A plataforma permite centralizar informações sobre ocorrências urbanas, contribuindo para a identificação de problemas, a participação cidadã e a melhoria da gestão dos espaços públicos.",
      en: "Academic project for reporting, managing and tracking urban issues, making it easier for citizens to communicate with the agencies responsible for solving problems in the city. The platform brings reports together in one place, helping to identify problems, encourage civic participation and improve how public spaces are managed.",
    },
    tecnologias: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    imagem: "/assets/CIDUP.png",
    linkSite: "https://cidup.vercel.app",
    linkCodigo: "",
    exibir: true,
  },
  {
    id: "convites",
    titulo: "Convites Interativos",
    categoria: { pt: "Projeto criativo", en: "Creative project" },
    contexto: { pt: "Freelance", en: "Freelance" },
    ano: "2026",
    status: "concluido",
    descricao: {
      pt: "Convites digitais interativos e responsivos, com animações, efeitos visuais, temas personalizados e confirmação de presença pelo WhatsApp. Exemplos: convites temáticos de borboletas, Harry Potter e Marvel.",
      en: "Interactive, responsive digital invitations with animations, visual effects, custom themes and RSVP through WhatsApp. Examples: butterfly, Harry Potter and Marvel themed invitations.",
    },
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Canvas"],
    imagem: "",
    dominio: "convite-*.vercel.app",
    linkSite: "",
    exemplos: [
      {
        rotulo: { pt: "Borboletas", en: "Butterflies" },
        href: "https://convite-borboleta.vercel.app/",
        imagem: "/assets/ConviteBorboleta.png",
      },
      {
        rotulo: { pt: "Harry Potter", en: "Harry Potter" },
        href: "https://convite-magia.vercel.app/",
        imagem: "/assets/Convites.png",
      },
      {
        rotulo: { pt: "Marvel", en: "Marvel" },
        href: "https://convite-marvel.vercel.app/",
        imagem: "/assets/ConviteMarvel.png",
      },
    ],
    linkCodigo: "",
    exibir: true,
  },
];

/** Cards pequenos: a descrição deve caber em uma linha (até ~40 letras). */
const projetosAcademicos: Projeto[] = [
  {
    id: "cidup-academico",
    titulo: "CIDUP",
    descricao: { pt: "Registro de denúncias urbanas.", en: "Reporting of urban issues." },
    imagem: "/assets/CIDUP.png",
    tecnologias: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    linkSite: "https://cidup.vercel.app",
    linkCodigo: "https://github.com/otavio2019/cidup",
    exibir: true,
  },
  {
    id: "stoqnet",
    titulo: "StoqNET",
    descricao: { pt: "Controle de estoque e produtos.", en: "Stock and product management." },
    imagem: "/assets/StoqNET.png",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: true,
  },
  {
    id: "barbearia",
    titulo: "Barbearia UNIFIP",
    descricao: { pt: "Agendamento de horários on-line.", en: "Online appointment booking." },
    imagem: "/assets/BarbeariaUnifip.png",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: true,
  },
  {
    id: "receitahub",
    titulo: "ReceitaHub",
    descricao: { pt: "Busca e divulgação de receitas.", en: "Recipe search and sharing." },
    imagem: "/assets/ReceitaHUB.png",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: true,
  },
  {
    id: "godot",
    titulo: "Godot Game",
    descricao: { pt: "Jogo 2D de plataforma.", en: "2D platform game." },
    imagem: "/assets/Godot.png",
    tecnologias: ["Godot", "GDScript"],
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: true,
  },
  {
    id: "ads-website",
    titulo: "ADS Website",
    descricao: { pt: "Site institucional do curso de ADS.", en: "Website for the ADS degree program." },
    imagem: "/assets/SiteADS.png",
    tecnologias: ["HTML", "CSS"],
    linkSite: "",
    linkCodigo: GITHUB_URL,
    exibir: false,
  },
  {
    id: "todolist",
    titulo: "TodoList",
    descricao: { pt: "Organizador de tarefas diárias.", en: "Daily task organizer." },
    imagem: "/assets/TodoList.png",
    tecnologias: ["HTML", "CSS", "JavaScript"],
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
  iniciais: "AA",
  /** Usado no título da aba, junto com o nome. */
  cargo: { pt: "Desenvolvedor Web Full Stack", en: "Full Stack Web Developer" },
  /** Meta description (a versão em português também está no index.html). */
  descricaoSite: {
    pt: "Portfólio de Antonio Angelo, desenvolvedor web Full Stack. Sites, sistemas e aplicações web modernas, da interface à publicação.",
    en: "Portfolio of Antonio Angelo, Full Stack web developer. Modern websites, systems and web applications, from interface to release.",
  },
  /** Caminho do PDF em /public (ex.: "/curriculo.pdf"). Vazio = botão e link escondidos. */
  curriculo: "",

  /** Seções numeradas: menu e rodapé. */
  navegacao: [
    { id: "sobre", rotulo: { pt: "Sobre", en: "About" } },
    { id: "criacao", rotulo: { pt: "Criação", en: "Craft" } },
    { id: "projetos", rotulo: { pt: "Projetos", en: "Projects" } },
    { id: "contato", rotulo: { pt: "Contato", en: "Contact" } },
  ],

  hero: {
    /** A palavra animada fica entre `antes` e `depois` (a ordem muda em inglês). */
    antes: { pt: "Desenvolvedor", en: "" },
    palavras: { pt: ["web", "de software", "de sites"], en: ["web", "software", "website"] },
    depois: { pt: "", en: "developer" },
    frase: {
      pt: "Transformo ideias em experiências digitais, do conceito à entrega.",
      en: "I turn ideas into digital experiences, from concept to delivery.",
    },
    verProjetos: { pt: "Ver projetos", en: "View projects" },
    entrarEmContato: { pt: "Entrar em contato", en: "Get in touch" },
  },

  marquee,

  sobre: {
    titulo: titulo(["Código, design", "e gente."], ["Code, design", "and people."]),
    paragrafos: {
      pt: [
        "Sou Antonio Angelo, desenvolvedor web Full Stack formado em Análise e Desenvolvimento de Sistemas pela UNIFIP. Crio sites, sistemas e aplicações web modernas, da interface à publicação.",
        "Antes do código, trabalhei com design gráfico e atendimento ao público. Essa bagagem me ajuda a criar interfaces intuitivas, pensadas para quem vai usar.",
      ],
      en: [
        "I'm Antonio Angelo, a Full Stack web developer with a degree in Systems Analysis and Development from UNIFIP. I build modern websites, systems and web applications, from interface to release.",
        "Before code, I worked in graphic design and customer service. That background helps me create intuitive interfaces, designed for the people who will use them.",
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

  criacao: {
    titulo: titulo(["Desenvolvimento", "web"], ["Web", "development"]),
    stack,
  },

  projetos: {
    titulo: titulo(["Trabalhos", "recentes"], ["Recent", "work"]),
    academicosTitulo: { pt: "Projetos acadêmicos", en: "Academic projects" },
    destaques: projetosDestaque,
    academicos: projetosAcademicos,
  },

  processo: {
    titulo: { pt: "Como trabalho", en: "How I work" },
    etapas: [
      {
        titulo: { pt: "Entendimento", en: "Discovery" },
        texto: { pt: "Objetivo, público e o que o projeto precisa resolver.", en: "Goals, audience and what the project needs to solve." },
      },
      {
        titulo: { pt: "Design", en: "Design" },
        texto: { pt: "Estrutura, fluxo e visual antes do código.", en: "Structure, flow and visuals before any code." },
      },
      {
        titulo: { pt: "Desenvolvimento", en: "Development" },
        texto: { pt: "Código limpo, componentizado, responsivo e testado.", en: "Clean, component-based, responsive and tested code." },
      },
      {
        titulo: { pt: "Deploy", en: "Deployment" },
        texto: { pt: "Publicação, ajustes finais e acompanhamento.", en: "Release, final adjustments and follow-up." },
      },
    ],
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
      pt: "Sites e sistemas web com código limpo e interfaces que funcionam.",
      en: "Websites and web systems with clean code and interfaces that work.",
    },
    navegacao: { pt: "Navegação", en: "Navigation" },
    mais: { pt: "Mais", en: "More" },
    inicio: { pt: "Início", en: "Home" },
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
    abrirMenu: { pt: "Abrir menu", en: "Open menu" },
    fecharMenu: { pt: "Fechar menu", en: "Close menu" },
    irAoInicio: { pt: "AA, ir para o início", en: "AA, go to top" },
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
    verMais: { pt: "Veja mais", en: "See more" },
    verMenos: { pt: "Ver menos", en: "See less" },
    concluido: { pt: "Concluído", en: "Completed" },
    andamento: { pt: "Em andamento", en: "In progress" },
    tecnologias: { pt: "Tecnologias", en: "Technologies" },
    verSite: { pt: "Ver site", en: "View site" },
    codigo: { pt: "Código", en: "Code" },
    verSiteDe: { pt: "Ver site do projeto {nome}", en: "View the {nome} site" },
    codigoDe: { pt: "Ver código do projeto {nome} no GitHub", en: "View the {nome} code on GitHub" },
    abrirConvite: { pt: "Abrir o convite {nome}", en: "Open the {nome} invitation" },
    novaAba: { pt: "(abre em nova aba)", en: "(opens in a new tab)" },
  },
};
