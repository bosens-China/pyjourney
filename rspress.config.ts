import { resolve } from "node:path";
import { pluginTailwindcss } from "@rsbuild/plugin-tailwindcss";
import { defineConfig } from "@rspress/core";

const base = process.env.PYJOURNEY_BASE ?? "/";
const siteOrigin = process.env.PYJOURNEY_SITE;

export default defineConfig({
  root: resolve(import.meta.dirname, "src/content/docs"),
  outDir: "dist",
  base,
  siteOrigin,
  title: "Python 漫游指南",
  description: "从零开始，读懂现代 Python 3.15 的语言本质与工程之美。",
  lang: "zh",
  llms: true,
  markdown: {
    link: { checkAnchors: true },
  },
  globalStyles: resolve(import.meta.dirname, "tailwind.css"),
  builderConfig: {
    plugins: [pluginTailwindcss()],
    server: {
      host: "127.0.0.1",
    },
    resolve: {
      alias: {
        "@": resolve(import.meta.dirname, "src"),
      },
    },
  },
  i18nSource: (translations) => ({
    ...translations,
    prevPageText: { ...translations.prevPageText, zh: "上一节" },
    nextPageText: { ...translations.nextPageText, zh: "下一节" },
  }),
  logo: "/logo.svg",
  logoText: "Python 漫游指南",
  icon: "/logo.svg",
  route: { cleanUrls: true },
  themeConfig: {
    llmsUI: true,
    lastUpdated: false,
    footer: {
      message: "以 Python 3.15 官方文档为基准",
    },
    socialLinks: [
      {
        icon: "github",
        mode: "link",
        content: "https://github.com/bosens-China/pyjourney",
      },
    ],
  },
});
