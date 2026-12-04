import { getCollection } from "astro:content";
import { toFumadocsSource } from "@fumadocs/astro/source";
import { createPress } from "@fumapress/astro/config";
import { PROJECTS, resolveProjectIcon } from "@/lib/projects";
import { NavTitle } from "@/components/NavTitle";

const docs = toFumadocsSource(await getCollection("docs"), await getCollection("meta"));

export const app = createPress(docs, {
  icon(icon) {
    return resolveProjectIcon(icon);
  },
});

export default app.config({
  site: {
    name: "Topper",
    git: {
      provider: "github",
      user: "Topper-MC",
      repo: "Wiki",
      branch: "main",
    },
  },
  head: [
    {
      tag: "link",
      attrs: { rel: "icon", href: "https://topper-mc.github.io/Assets/topper/logo.svg", type: "image/svg+xml" },
    },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" } },
    {
      tag: "link",
      attrs: {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap",
      },
    },
  ],
  ui: {
    layoutProps: {
      nav: {
        title: <NavTitle />,
      },
      githubUrl: "https://github.com/Topper-MC",
      links: [
        {
          type: "menu",
          text: "Projects",
          on: "nav",
          items: PROJECTS.map((project) => ({
            text: project.title,
            description: project.description,
            url: project.url,
            icon: resolveProjectIcon(project.id, "size-5"),
          })),
        },
      ],
    },
  },
});
