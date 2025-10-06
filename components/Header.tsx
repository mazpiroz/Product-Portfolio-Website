import type { SiteConfig } from "../lib/config.ts";

export interface HeaderProps {
  config: SiteConfig;
}

export default function Header({ config }: HeaderProps) {
  const { logo } = config;
  const imageElement = logo.showImage && logo.logoUrl && (
    <img
      src={logo.logoUrl}
      alt={logo.logoAlt || config.name}
      class="h-8 w-auto"
    />
  );
  const textElement = logo.showText && (
    <span>{config.name}</span>
  );

  return (
    <header class="w-full">
      <div class="flex items-center justify-between">
        <a href="/" class="text-xl font-bold hover:text-slate-600 dark:hover:text-slate-400 transition-colors flex items-center gap-3">
          {logo.order === "image-first" ? (
            <>
              {imageElement}
              {textElement}
            </>
          ) : (
            <>
              {textElement}
              {imageElement}
            </>
          )}
        </a>

        <nav class="flex items-center gap-6">
          <a
            href="/#about"
            class="text-sm hover:text-slate-600 dark:hover:text-slate-400 transition-colors relative group"
          >
            About
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-600 dark:bg-slate-400 transition-all group-hover:w-full"></span>
          </a>
          <a
            href="/#projects"
            class="text-sm hover:text-slate-600 dark:hover:text-slate-400 transition-colors relative group"
          >
            Projects
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-600 dark:bg-slate-400 transition-all group-hover:w-full"></span>
          </a>
          <a
            href="/#contact"
            class="text-sm hover:text-slate-600 dark:hover:text-slate-400 transition-colors relative group"
          >
            Contact
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-600 dark:bg-slate-400 transition-all group-hover:w-full"></span>
          </a>
        </nav>
      </div>
    </header>
  );
}
