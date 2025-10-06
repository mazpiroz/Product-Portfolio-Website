import type { SiteConfig } from "../lib/config.ts";
import SocialIcons from "./SocialIcons.tsx";

export interface ContactProps {
  config: SiteConfig;
}

export default function Contact({ config }: ContactProps) {
  return (
    <section id="contact" class="py-16 px-4">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">Get In Touch</h2>
        <p class="text-lg text-gray-700 dark:text-gray-300 mb-8">
          Feel free to reach out for collaborations or just a friendly chat.
        </p>

        <div class="flex flex-col gap-4 mb-8">
          <a
            href={`mailto:${config.email}`}
            class="text-slate-600 dark:text-slate-400 hover:underline flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {config.email}
          </a>
        </div>

        <SocialIcons social={config.social} />
      </div>
    </section>
  );
}
