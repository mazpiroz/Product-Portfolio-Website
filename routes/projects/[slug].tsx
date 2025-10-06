import { Head } from "fresh/runtime";
import { define } from "../../utils.ts";
import { loadProjectBySlug } from "../../lib/config.ts";
import ProjectDetail from "../../components/ProjectDetail.tsx";
import ProjectPasswordPrompt from "../../islands/ProjectPasswordPrompt.tsx";

export default define.page(function ProjectPage(ctx) {
  const { slug } = ctx.params;
  const { siteConfig, projects } = ctx.state;

  // Load project from the already-loaded projects in state
  const project = projects?.find((p) => p.slug === slug);

  if (!project || !siteConfig) {
    return (
      <>
        <Head>
          <title>Project Not Found</title>
        </Head>
        <main class="container mx-auto px-4 py-16">
          <h1 class="text-4xl font-bold mb-4">Project Not Found</h1>
          <p class="text-gray-600 dark:text-gray-400">
            The project you're looking for doesn't exist.
          </p>
          <a href="/" class="text-slate-600 dark:text-slate-400 hover:underline mt-4 inline-block">
            ← Back to Home
          </a>
        </main>
      </>
    );
  }

  const isPasswordProtected = siteConfig.features.projectsPasswordProtected;

  return (
    <>
      <Head>
        <title>{project.title} - {siteConfig.name}</title>
        <meta name="description" content={project.description} />
        <meta name="keywords" content={project.tags.join(", ")} />
      </Head>

      <main>
        {isPasswordProtected ? (
          <>
            <ProjectPasswordPrompt
              correctPassword={siteConfig.features.projectsPassword}
            />
            <ProjectDetail project={project} />
          </>
        ) : (
          <ProjectDetail project={project} />
        )}
      </main>
    </>
  );
});
