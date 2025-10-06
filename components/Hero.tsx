import type { SiteConfig } from "../lib/config.ts";

export interface HeroProps {
  config: SiteConfig;
}

export default function Hero({ config }: HeroProps) {
  return (
    <section class="py-20 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          {config.name}
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8">
          {config.tagline}
        </p>
        <p class="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          {config.bio}
        </p>
      </div>
    </section>
  );
}
