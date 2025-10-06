import { createDefine } from "fresh";
import type { SiteConfig, Project } from "./lib/config.ts";

// This specifies the type of "ctx.state" which is used to share
// data among middlewares, layouts and routes.
export interface State {
  shared: string;
  siteConfig?: SiteConfig;
  projects?: Project[];
  project?: Project;
}

export const define = createDefine<State>();
