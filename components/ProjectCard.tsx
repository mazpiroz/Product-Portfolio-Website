import type { Project } from "../lib/config.ts";

export interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={`/projects/${project.slug}`}
      class="block p-6 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-slate-500 dark:hover:border-slate-500 transition-all hover:shadow-lg"
    >
      <div class="flex items-start justify-between mb-4">
        <h3 class="text-xl font-bold">{project.title}</h3>
        {project.featured && (
          <span class="text-xs bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2 py-1 rounded">
            Featured
          </span>
        )}
      </div>

      <p class="text-gray-600 dark:text-gray-400 mb-4">
        {project.description}
      </p>

      <div class="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span key={tag} class="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      <div class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
        <span>{project.year}</span>
        <span class="text-slate-600 dark:text-slate-400">View Project →</span>
      </div>
    </a>
  );
}
