# vuepress-blog · 个人技术博客（VuePress 2 + GitHub Pages）

基于 [VuePress 2](https://vuepress.vuejs.org/zh/) 官方脚手架标准搭建的个人技术分享博客，
已从官方默认主题切换到 [vuepress-theme-hope](https://theme-hope.vuejs.press/zh/)
（博客列表首页、分类 / 标签 / 时间线、本地全文搜索、深色模式），
部署到 GitHub Pages 免费公网访问。后续改造只需改 `docs/.vuepress/config.ts` 一处。

## 技术栈与版本

| 组件 | 版本 | 说明 |
| --- | --- | --- |
| VuePress | 2.0.0-rc.33 | 核心框架（VuePress 2 官方以 `vuepress@next` 发布） |
| vuepress-theme-hope | ^2.0.0-rc.112 | 博客主题：博客首页、分类/标签/时间线、页头信息、评论扩展 |
| @vuepress/bundler-vite | 2.0.0-rc.33 | 官方 Vite 打包器，启动快、热更新快 |
| @vuepress/plugin-slimsearch | ^2.0.0-rc.144 | Hope 内置接入的本地全文搜索（`plugins.slimsearch`） |
| sass-embedded | ^1.109.0 | 支持 `palette.scss` / `index.scss` 自定义样式 |
| Node.js | ≥ 20（推荐 22 LTS，当前依赖要求 Node 22） | 见 `package.json` 的 `engines` |

> 为什么不用 VuePress 1.x？1.x 已停止维护且文档不再更新；2.x 是当前官方标准。

## 快速开始

```bash
# 1. 安装依赖（项目根目录，仅首次需要）
npm install

# 2. 本地开发（默认 http://localhost:8080，改文件自动热更新）
npm run docs:dev

# 3. 构建静态站点（产物在 docs/.vuepress/dist）
npm run docs:build

# 4. 本地预览构建产物
npm run docs:preview
```

也可以用简写：`npm run dev` / `npm run build` / `npm run preview`（效果相同）。

## 项目结构

```text
vuepress-blog/
├── .github/workflows/deploy.yml   # GitHub Actions 自动部署到 Pages
├── package.json                   # 依赖与脚本（dev / build / preview）
├── .gitignore                     # 忽略 node_modules、构建产物等
├── README.md                      # 本文件：项目说明
└── docs/                          # ★ 站点内容根目录，写文章都在这里
    ├── README.md                  # 博客首页（layout: Blog，改这里换首页文案）
    ├── about.md                   # 关于我
    ├── frontend/                  # 顶级分类「前端」→ 导航栏第 2 项
    │   ├── README.md              # 分类首页（同时是侧边栏分组标题与链接）
    │   └── css/                   # 小分类「CSS 与布局」
    │       ├── README.md          # 小分类首页
    │       └── *.md               # 文章
    ├── backend/                   # 顶级分类「后端」
    │   └── api/
    ├── toolchain/                 # 顶级分类「工具链」
    │   ├── vuepress/              # 小分类「VuePress 与博客」
    │   └── deploy/                # 小分类「部署与 CI」
    └── essays/                    # 顶级分类「随笔」
        └── writing/
    └── .vuepress/                 # ★ 站点配置（改博客只需动这里）
        ├── config.ts              # 标题、导航栏、侧边栏、搜索、base 等全部配置
        ├── components/            # 自定义组件（薄封装，样式仍走主题官方组件）
        │   └── CategoryArticles.vue
        ├── styles/
        │   ├── config.scss        # 品牌色 $theme-color
        │   ├── palette.scss       # Hope 调色板变量（可选覆盖）
        │   └── index.scss         # 自定义 CSS
        └── public/images/         # 静态资源：logo.svg / favicon.svg / hero.svg
```

> 目录树 = 分类树：`docs/<分类>/` 对应导航栏的一项，`docs/<分类>/<小分类>/` 是页内的小分类，
> `README.md` 是该分类/小分类的索引页（frontmatter 里的 `title` 即侧边栏分组标题）。

## 接手后先改这 4 处（5 分钟）

1. **`docs/.vuepress/config.ts`**：改 `title`、`hostname`、`author`、`repo`（GitHub 仓库）、
   导航栏与侧边栏；文件头注释有逐行中文说明。
2. **`docs/README.md`**：改博客首页 `heroText` / `tagline` / `projects` 与页脚文案。
3. **`docs/about.md`**：改成你的简介与联系方式（搜 `TODO` 即可定位）。
4. **部署 `base`**：仓库是 `<用户名>.github.io` 保持 `'/'` 不动（见下文）；
   普通项目仓库改为 `'/仓库名/'`。

## 写一篇文章的标准流程

1. 在对应分类目录下新建 `.md` 文件（如 `docs/frontend/css/my-post.md`）；
2. 文件头写 frontmatter（`title` / `date` / `category` / `tags` 一项别漏，Hope 博客列表靠它们生成），正文以 `# 标题` 开头，用 `##` 分节；
3. `npm run docs:dev` 本地确认，`git add . && git commit && git push` 发布。

**不用改任何配置**：分类页的目录树、小分类页的文章列表、左侧边栏的树都会自动更新。

## 分类导航体系（导航一项 = 一个分类）

| 层级 | 载体 | 说明 |
| --- | --- | --- |
| 顶级分类 | `docs/<分类>/` + 导航栏一项 | 导航栏直接链接到 `/<分类>/`，不做下拉菜单 |
| 小分类 | `docs/<分类>/<小分类>/` | 分类页目录树里的一层 + 侧边栏分组 |
| 索引页 | 目录下的 `README.md` | frontmatter `title` 即侧边栏分组标题；`article: false` 让它不进文章列表；`index: false` + `dir.link` 让它在侧边栏里只出现一次（标题即链接） |
| 文章列表 | 目录里的 `*.md` | 按 frontmatter `date` 倒序 |

页面排版全部使用**主题官方组件**：分类页用 `<Catalog />`（官方目录树），
小分类页用 `<ArticleList />`（官方文章列表），不修改主题源码。

侧边栏用 `sidebar: { '/<分类>/': 'structure' }` 按目录结构自动生成，
新增文章时不需要维护侧边栏配置。

详见站内《[用目录树做博客的分类导航](/toolchain/vuepress/category-navigation.md)》与
《[快速开始：如何写一篇技术博客](/toolchain/vuepress/getting-started.md)》。

## 部署到 GitHub Pages（免费公网访问）

本项目内置 `.github/workflows/deploy.yml`，采用 GitHub 官方推荐的
**GitHub Actions 发布**方式，无需手动上传构建产物。

### 两种仓库命名（二选一）

| 方式 | 仓库名 | 访问地址 | `base` 配置 |
| --- | --- | --- | --- |
| 用户站点（推荐） | `<你的用户名>.github.io` | `https://<你的用户名>.github.io/` | 保持 `'/'` |
| 项目站点 | 任意，如 `my-blog` | `https://<你的用户名>.github.io/my-blog/` | 改为 `'/my-blog/'` |

### 发布步骤

```bash
npm install
npm run docs:build        # 先本地构建验证一遍

git init
git add .
git commit -m "init: VuePress 博客初始化"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后在 GitHub 仓库页面：**Settings → Pages → Build and deployment → 来源选
「GitHub Actions」**。推送后 Actions 会自动构建（约 1–3 分钟），
在 Actions 出现绿勾后到 Settings → Pages 查看站点地址即可访问。
之后每次 `git push` 都会自动重新发布。

::: warning
来源必须选「GitHub Actions」。若保持「Deploy from a branch」，GitHub 会用
Jekyll 渲染**仓库根目录**并把 `README.md` 当首页发布，且会覆盖掉 Actions
部署好的站点——而工作流依然显示成功。改完设置后**记得再触发一次工作流**
（Actions → Run workflow），否则旧版本仍在对外服务。
:::

完整说明（含自定义域名、常见问题排错）见站内
《部署到 GitHub Pages》一页，或 `docs/toolchain/deploy/deploy-github-pages.md`。

## 后续进阶（本脚手架已预留好抓手）

- **当前主题就是 Hope**：评论（Waline/Giscus 等）、相册、幻灯片等扩展按
  [Hope 文档](https://theme-hope.vuejs.press/zh/) 在 `hopeTheme({ plugins: { ... } })`
  中开启即可，开启前需要先装对应插件包。若以后想换回官方默认主题，
  完整备份在同级目录 `../vuepress-blog-backup-default-theme/`，直接恢复该目录即可。
- **回滚方法（不用备份目录时）**：`git checkout -- docs/.vuepress/config.ts docs/README.md docs/.vuepress/styles`
  后 `npm remove vuepress-theme-hope` 再 `npm install`（需先有 git 提交）。
- **图片**：放 `docs/.vuepress/public/images/`，用 `/images/xxx.png` 引用；
  图多时可改用图床/OSS 避免仓库膨胀。
- **自定义域名**：域名加 CNAME 指向 `<用户名>.github.io`，再在仓库
  Settings → Pages 填入并开启 HTTPS，`base` 保持 `'/'`。
- **样式**：改 `docs/.vuepress/styles/config.scss`（品牌色 `$theme-color`）、
  `palette.scss`（调色板变量）与 `index.scss`（自定义规则），
  不要去改 `node_modules` 里的主题源码。

## 常见问题

- **页面打开但样式/图片全 404**：多半是项目站点没改对 `base`（见上表）。
- **构建报错**：先本地 `npm run docs:build` 看终端报错，常见是 Markdown 容器语法写错、
  站内链接指向了不存在的文件，或两个页面的路径撞车（例如 `README.md` 与自动生成的目录页）。
- **文章没出现在首页列表/分类页**：检查 frontmatter 是否写了 `date`（列表按日期收录）和 `category` / `tags`；
  分类索引页需要写 `article: false` 才不会混进文章列表。
- **分类页没有文章**：文章必须放在该分类目录（含子目录）里，目录路径与页面路径前缀一致。
- **构建时出现 `is missing it's sidebar config` 警告**：自动生成的分类/标签/时间线页面没有侧栏配置时的提示，不影响构建与访问，可忽略。
- **最后更新时间不显示**：依赖 git 提交记录，确认仓库已提交过该文件。
- **线上显示的是 README 而不是博客**（Actions 全绿但页面不对）：Pages 的发布来源
  仍是「Deploy from a branch」，Jekyll 把仓库根目录当站点发布了。
  改成「GitHub Actions」并重新触发一次工作流即可；排查命令见站内
  《部署到 GitHub Pages》的常见问题一节。

## 参考文档

- [VuePress 官方文档](https://vuepress.vuejs.org/zh/)
- [vuepress-theme-hope 文档](https://theme-hope.vuejs.press/zh/)
- [GitHub Pages 文档](https://docs.github.com/zh/pages)
