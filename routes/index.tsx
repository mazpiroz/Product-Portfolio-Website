import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import Hero from "../components/Hero.tsx";
import About from "../components/About.tsx";
import ProjectsGrid from "../components/ProjectsGrid.tsx";
import Contact from "../components/Contact.tsx";

export default define.page(function Home(ctx) {
  const { siteConfig, projects } = ctx.state;

  if (!siteConfig || !projects) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>{siteConfig.meta.title}</title>
        <meta name="description" content={siteConfig.meta.description} />
        <meta name="keywords" content={siteConfig.meta.keywords.join(", ")} />
      </Head>

      <main>
        <Hero config={siteConfig} />
        <About config={siteConfig} />
        <ProjectsGrid projects={projects} />
        <Contact config={siteConfig} />
      </main>
    </>
  );
});
