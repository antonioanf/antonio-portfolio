import { MonitorSmartphone } from "lucide-react";
import type { ComponentType } from "react";
import {
  SiCss,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGodotengine,
  SiHtml5,
  SiNextdotjs,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import type { TechIcone } from "../data/perfil";

type Icone = ComponentType<{ size?: number | string; className?: string; "aria-hidden"?: boolean }>;

/** Chave (de perfil.ts) → componente de ícone. Marcas vêm do Simple Icons; o resto, do lucide. */
export const techIcons: Record<TechIcone, Icone> = {
  react: SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  vite: SiVite,
  supabase: SiSupabase,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  githubactions: SiGithubactions,
  vercel: SiVercel,
  framer: SiFramer,
  html: SiHtml5,
  css: SiCss, // SiCss3 não existe no react-icons 5.7
  godot: SiGodotengine,
  figma: SiFigma,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  responsivo: MonitorSmartphone,
};

/** Cor oficial da marca, usada no hover. Marcas em preto e branco (Next.js, Vercel, GitHub) ficam de fora e usam --fg. */
export const techCores: Partial<Record<TechIcone, string>> = {
  react: "#61dafb",
  typescript: "#3178c6",
  javascript: "#f7df1e",
  tailwind: "#06b6d4",
  nodejs: "#5fa04e",
  supabase: "#3fcf8e",
  postgresql: "#4169e1",
  git: "#f05032",
  figma: "#f24e1e",
  framer: "#0055ff",
  html: "#e34f26",
  css: "#1572b6",
};
