import type { ComponentType } from "react";
import {
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import type { TechIcone } from "../data/perfil";

type Icone = ComponentType<{ size?: number | string; className?: string; "aria-hidden"?: boolean }>;

/** Chave (de perfil.ts) → ícone da marca (Simple Icons). */
export const techIcons: Record<TechIcone, Icone> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  supabase: SiSupabase,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
  figma: SiFigma,
};
