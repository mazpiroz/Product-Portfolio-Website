import { define } from "../utils.ts";
import Header from "../components/Header.tsx";
import ThemeToggle from "../islands/ThemeToggle.tsx";
import { getThemeClass } from "../lib/themes.ts";

export default define.page(function App({ Component, state }) {
  const { siteConfig } = state;

  if (!siteConfig) {
    return <div>Loading...</div>;
  }

  const themeClass = getThemeClass(siteConfig.theme);

  return (
    <html lang="en" class={themeClass}>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>portfolio</title>
        <link rel="icon" href="/favicon.ico" />

        {/* Font imports based on theme */}
        {siteConfig.theme === "creative" && (
          <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&family=Quicksand:wght@600;700&display=swap" rel="stylesheet" />
        )}
        {siteConfig.theme === "tech" && (
          <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet" />
        )}
        {siteConfig.theme === "ocean" && (
          <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Lato:wght@400;700&display=swap" rel="stylesheet" />
        )}

        {/* Theme initialization script - prevents flash of unstyled content */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const stored = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (stored === 'dark' || (!stored && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body>
        <div class="min-h-screen flex flex-col">
          <div class="flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-800">
            <div class="flex-1">
              <Header config={siteConfig} />
            </div>
            {siteConfig.features.darkMode && <ThemeToggle />}
          </div>
          <Component />
        </div>
      </body>
    </html>
  );
});
