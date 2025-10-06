import type { Theme, ThemeName } from "./config.ts";

export function getThemeStyles(theme: Theme, isDark: boolean): string {
  const colors = isDark ? theme.colors.dark : theme.colors.light;

  return `
    --color-background: ${colors.background};
    --color-foreground: ${colors.foreground};
    --color-accent: ${colors.accent};
    --color-accent-hover: ${colors.accentHover};
    --color-muted: ${colors.muted};
    --color-border: ${colors.border};
    --font-family: ${theme.fontFamily};
  `.trim();
}

export function getThemeClass(themeName: ThemeName): string {
  return `theme-${themeName}`;
}
