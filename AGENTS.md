# PyJourney 仓库约定

- 产品定位、阅读体验、技术选型与全书目录见 [docs/index.md](./docs/index.md) 与 [docs/PRD.md](./docs/PRD.md)；改动产品规则、章节结构或交互形态前先按需查阅，改完同步更新。
- 本书以 **Python 3.15 官方文档** 为事实基准，坚持「只推一种现代最佳实践」，不并列历史旧写法。
- **按需配置原则**：SVG 图解、交互组件、多步骤幻灯片与节末自检题均按需添加，只服务于直觉理解与关键易错点，不机械套模板，不引入代码编辑器或在线刷题判题系统。
- **严守 Rspress 2 默认主题**：禁止覆盖 Rspress 原生 `--rp-*` 配色、字体或 `.rp-doc` 排版样式；自定义组件通过 CSS 变量映射原生跟随浅/深色主题。
- **组件复用与样式底线**：
  - 交互组件统一基于 `src/components/ui/`（shadcn/ui）构建；组件、幻灯片与自检题内的 Python 代码统一通过 `<PythonCode />` 高亮，禁止裸纯文本代码块；
  - 因项目不加载 Tailwind Preflight，所有自定义 `<button>`（尤其是 ghost / Tab / 可点击代码行）必须显式声明 `bg-transparent` 或明确背景色，避免露出浏览器默认灰底；
  - 可读辅助文案、未执行代码行、空状态与非激活徽标统一使用 `text-muted-foreground`（`--rp-c-text-2`），避免使用暗色下过淡的 `--rp-c-text-3`；
  - 禁止引入在 Rspress `llms: true`（`SSG-MD`）渲染期调用 DOM 集合 API 的组件（如 Radix `Slider`）；所有组件必须兼容桌面端与手机端（`375px`，允许局部横向滚动，不允许挤压错位或无法点击）。
- **本地开发与验收**：`rspress.config.ts` 保持 `builderConfig.server.host: "127.0.0.1"`（避免 Windows + Node 17+ 仅监听 IPv6 `::1`）；改动组件或配置后以 `pnpm check && pnpm build` 校验 `node_md` / `node` / `web` 全部通过。
