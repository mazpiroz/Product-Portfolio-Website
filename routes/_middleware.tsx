import { define } from "../utils.ts";
import { loadSiteConfig, loadProjects } from "../lib/config.ts";

export const handler = define.handlers(async (ctx) => {
  const [siteConfig, projects] = await Promise.all([
    loadSiteConfig(),
    loadProjects(),
  ]);
  ctx.state.siteConfig = siteConfig;
  ctx.state.projects = projects;
  return ctx.next();
});
