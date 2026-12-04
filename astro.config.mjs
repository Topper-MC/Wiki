// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import press from "@fumapress/astro";
import { rehypeCodeDefaultOptions } from "fumadocs-core/mdx-plugins";
import { remarkGithubAlerts } from "./plugins/remark-github-alerts";
import { transformerMetaHighlight } from "./plugins/transformer-meta-highlight";

export default defineConfig({
  site: "https://topper-mc.github.io",
  base: "/Wiki",
  integrations: [
    press({
      collections: { docs: { dir: "content/docs" } },
      components: "./src/components/mdx.tsx",
      lastModified: true,
      includeProcessedMarkdown: true,
      mdastPlugins: [remarkGithubAlerts()],
      rehypeCodeOptions: {
        ...rehypeCodeDefaultOptions,
        transformers: [
          ...(rehypeCodeDefaultOptions.transformers ?? []),
          transformerMetaHighlight(),
        ],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});
