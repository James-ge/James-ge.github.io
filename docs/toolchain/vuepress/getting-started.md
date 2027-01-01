---
title: 快速开始：如何写一篇技术博客
date: 2026-12-29
category:
  - 工具链
tags:
  - vuepress
  - 写作
---

# 快速开始：如何写一篇技术博客

VuePress 的核心很简单：**文章就是 Markdown 文件**。
在 `docs` 目录下新建 `.md` 文件，保存后开发服务器会热更新，构建后即成为静态网页。
下面是标准操作流程。

## 1. 本地启动

```bash
# 在项目根目录（package.json 所在目录）执行
npm install     # 首次运行安装依赖
npm run docs:dev # 启动开发服务器，默认 http://localhost:8080
```

改完任意文件浏览器会自动刷新，无需重启。

## 2. 新建一篇文章

**放进哪个目录，就属于哪个分类**。以「CSS 与布局」这个小分类为例：

```text
docs/frontend/css/modern-css-layout.md
```

文件内容：

```md
---
title: 现代 CSS 布局的三条主线
date: 2026-12-30
category:
  - 前端
tags:
  - css
  - 布局
---

# 现代 CSS 布局的三条主线

正文从这里开始……
```

保存后，这篇文章会自动出现在：

- `/frontend/css/` 小分类页的文章列表里
- `/frontend/` 分类页的文章列表里
- 左侧边栏 `前端 → CSS 与布局` 分组下
- `/article/` 全部文章、时间线、标签页

**不需要修改任何配置文件。**

## 3. frontmatter 规范（文件头）

每个 `.md` 文件开头两行 `---` 之间是 frontmatter（元信息）：

| 字段 | 说明 | 示例 |
| --- | --- | --- |
| `title` | 文章标题，显示在列表与浏览器标签页 | `title: 如何用好 Docker` |
| `date` | 发布日期，决定列表排序与时间线位置 | `date: 2026-12-29` |
| `category` | 顶级分类（对应导航栏的分类） | `category: [前端]` |
| `tags` | 标签，用于标签页与文章元信息 | `tags: [vuepress, 写作]` |
| `article` | 设为 `false` 时不作为文章出现 | `article: false` |

`category` / `tags` 是 Hope 主题的字段名，
写 `categories` / `tags` 也可以（主题两种都认）。

## 4. 目录组织

```text
docs/
├── README.md              # 博客首页（layout: Blog）
├── about.md               # 关于我
├── frontend/              # 顶级分类「前端」
│   ├── README.md          # 分类首页（顶部导航的「前端」就指向这里）
│   └── css/               # 小分类「CSS 与布局」
│       ├── README.md      # 小分类首页
│       └── *.md           # 文章
└── toolchain/             # 顶级分类「工具链」
    └── deploy/
        └── *.md
```

规则很简单：

- **顶级分类** = 一个目录，目录名用英文（URL 友好），显示名由 `README.md` 的 `title` 决定
- **小分类** = 顶级分类下的子目录，同样用 `README.md` 做索引页
- **文章** = `.md` 文件

## 5. 新增一个分类

1. 新建目录，例如 `docs/backend/`
2. 在里面放一个 `README.md`，frontmatter 写上标题：

   ```yaml
   ---
   title: 后端
   desc: 接口、数据与工程实践
   article: false
   ---
   ```

   `article: false` 很重要：否则这个索引页会被当成一篇文章，
   混进文章列表和时间线。

3. 在 `docs/.vuepress/config.ts` 的 `navbar` 里加一项 `{ text: '后端', link: '/backend/' }`

## 6. 发布前检查

```bash
npm run docs:build   # 构建到 docs/.vuepress/dist（该目录不要提交到 git）
npm run docs:preview # 本地预览构建产物，确认无模板报错、链接无误
```

构建通过后提交代码到 GitHub，即可自动部署，详见
[部署到 GitHub Pages](/toolchain/deploy/deploy-github-pages.md)。

::: warning 注意
站内链接推荐直接写文件路径（如 `/toolchain/deploy/deploy-github-pages.md`），
VuePress 会在构建时校验并自动转成实际路径，写错文件名会导致构建报错。
:::
