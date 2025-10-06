import type { SiteConfig } from "../lib/config.ts";

export interface AboutProps {
  config: SiteConfig;
}

export default function About({ config }: AboutProps) {
  return (
    <section id="about" class="py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">About Me</h2>
        <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          {config.bio}
        </p>
        <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{config.location}</span>
        </div>
      </div>
    </section>
  );
}
