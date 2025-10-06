// Type definitions for configuration files

export type ThemeName = "elegant" | "creative" | "tech" | "ocean" | "dark";

export interface ThemeColors {
  background: string;
  foreground: string;
  accent: string;
  accentHover: string;
  muted: string;
  border: string;
}

export interface Theme {
  name: string;
  description: string;
  fontFamily: string;
  fontImport?: string;
  colors: {
    light: ThemeColors;
    dark: ThemeColors;
  };
}

export interface SiteConfig {
  name: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  logo: {
    showImage: boolean;
    showText: boolean;
    order: "image-first" | "text-first";
    logoUrl?: string;
    logoAlt?: string;
  };
  social: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    x?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
    bluesky?: string;
    mastodon?: string;
    discord?: string;
    twitch?: string;
    tiktok?: string;
    medium?: string;
    dev?: string;
    dribbble?: string;
    behance?: string;
  };
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  features: {
    darkMode: boolean;
    projectsPasswordProtected: boolean;
    projectsPassword: string;
  };
  theme: ThemeName;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  tags: string[];
  featured: boolean;
  year: string;
  links: {
    github?: string;
    live?: string;
    docs?: string;
  };
  content: {
    overview: string;
    challenges: string[];
    solutions: string[];
    images: string[];
  };
}

// Config loading functions
export async function loadSiteConfig(): Promise<SiteConfig> {
  const configPath = new URL("../config/site.json", import.meta.url);
  const content = await Deno.readTextFile(configPath);
  return JSON.parse(content);
}

export async function loadProjects(): Promise<Project[]> {
  const configPath = new URL("../config/projects.json", import.meta.url);
  const content = await Deno.readTextFile(configPath);
  return JSON.parse(content);
}

export async function loadProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await loadProjects();
  return projects.find((p) => p.slug === slug) || null;
}

export async function loadThemes(): Promise<Record<ThemeName, Theme>> {
  const themesPath = new URL("../config/themes.json", import.meta.url);
  const content = await Deno.readTextFile(themesPath);
  return JSON.parse(content);
}

export async function loadTheme(themeName: ThemeName): Promise<Theme> {
  const themes = await loadThemes();
  return themes[themeName];
}
