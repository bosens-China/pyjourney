---
name: pyjourney-authoring
description: >-
  Author, update, and verify chapters, interactive widgets, SVG diagrams,
  homepage sections, and GitHub Pages workflows in the PyJourney Rspress 2.2
  book repository. Use when adding or editing MDX chapters, building components
  under src/components/, tuning mobile/desktop layout, or maintaining CI/Pages
  deployment in e:\pyjourney.
---

# PyJourney 写作、组件与部署操作手册

## 1. Rspress 2.2 精确特性用法（已针对 `@rspress/core@2.2.1` 实测）

- **AI 阅读工具栏**：在 `rspress.config.ts` 中使用 `themeConfig.llmsUI: true`（不要写成 `{ viewOptions: true }`）。
- **代码块文件名与语言图标**：使用 `filename="path/to/file.py"` 触发编译期文件头与图标渲染（普通 `title="..."` 不会生成图标）。
- **操作系统 / 多方案切换标签**：使用 `import { Tabs, Tab } from "@rspress/core/theme"` 配合 `<Tabs groupId="os">`，不要使用不存在的围栏 `[Label]` 语法。
- **线性操作步骤**：使用 `import { Steps } from "@rspress/core/theme"` 包裹三级标题步骤（适用于环境准备与附录）。
- **避坑与提示容器**：按需使用原生 `:::warning 标题` / `:::tip 标题`（纯文本标题，兼容 `SSG-MD`）。
- **首页正文扩展**：`pageType: home` 会忽略 MDX 正文；需在 Hero/Features 下方插入自定义模块时，在 `index.mdx` 设置 `pageType: custom`、`search: false`，并通过 `<HomeLayout afterFeatures={<HomeSections />} />` 挂载。

## 2. 交互组件、SVG 图解与移动端（`375px`）规范

- **统一复用组件**：优先使用 `src/components/ui/`（`Button`、`Card`、`Badge`、`Tabs`、`Slider`、`PythonCode`）；多步骤分帧演示复用 `StepDeck`；轻量自检复用 `ConceptCheck`（报错题传 `codeLang="traceback"`）。
- **避免单行滚动条与指针错位**：宽代码块与 Traceback 必须由外层单一容器承担 `overflow-x-auto`，内层包 `min-w-max`，禁止给每个单行 `<button>` 单独加 `overflow-x-auto`；步骤标签放行首左侧，防止窄屏被长行挤出视口。
- **正文列宽与网格断点**：Rspress 正文主栏桌面宽约 `640–680px`，禁止强塞 4 列窄文字卡片（改用 `grid-cols-1 sm:grid-cols-2`）或硬编码过宽的 `min-w`；顶栏 `_nav.json` 一级入口保持精简（≤ 4 项）以兼容 `850px` 平板宽度。
- **响应式 SVG**：所有填充、描边与文字必须绑定 Rspress 与 `tailwind.css` 的 CSS 变量（`var(--rp-c-*)`、`var(--book-accent-*)`），并用 `useId()` 隔离 `<marker>` ID，不硬编码亮/暗单色。

## 3. 子路径构建与 GitHub Pages 部署核对

1. **本地子路径仿真构建**：
   ```powershell
   $env:PYJOURNEY_SITE = "https://bosens-china.github.io"
   $env:PYJOURNEY_BASE = "/pyjourney/"
   pnpm check && pnpm build
   ```
   确认 `dist/sitemap.xml` 与 `dist/llms.txt` 输出正常，且无 `node_md` / `node` / `web` 报错。
2. **自定义链接兼容子路径**：站内路由使用 `@rspress/core/theme` 的 `<Link href="/...">`，静态文件（如 `/llms.txt`）使用 `@rspress/core/runtime` 的 `withBase(...)`。
3. **切换部署分支前必查 Environment 白名单**：若更改 Pages 部署分支，先用 `gh api repos/<owner>/<repo>/environments/github-pages/deployment-branch-policies` 检查白名单，必要时追加目标分支。
