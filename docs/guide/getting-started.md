---
title: 快速开始：如何写一篇技术博客
date: 2026-12-29
category:
  - 博客写作
tags:
  - vuepress
  - 写作
---

# 快速开始：如何写一篇技术博客

VuePress 的核心很简单：**文章就是 Markdown 文件**。在 `docs` 目录下新建 `.md` 文件，
保存后开发服务器会热更新，构建后即成为静态网页。下面是标准操作流程。

## 1. 本地启动

```bash
# 在项目根目录（package.json 所在目录）执行
npm install     # 首次运行安装依赖
npm run docs:dev # 启动开发服务器，默认 http://localhost:8080
```

改完任意文件浏览器会自动刷新，无需重启。

## 2. 新建一篇文章

在 `docs` 下新建文件，例如 `docs/guide/my-first-post.md`：

```md
---
title: 我的第一篇文章
date: 2026-12-29
tags:
  - 示例
---

# 我的第一篇文章

这里写正文……

## 小标题

继续写内容。
```

然后把该文件路径加进侧边栏配置 `docs/.vuepress/config.ts` 的 `sidebar` 中，
文章就会出现在右侧目录里：

```ts
children: [
  '/guide/README.md',
  '/guide/getting-started.md',
  '/guide/my-first-post.md', // ← 新增这一行
]
```

## 3. frontmatter 规范（文件头）

每个 `.md` 文件开头两行 `---` 之间是 frontmatter（元信息）：

| 字段 | 说明 | 示例 |
| --- | --- | --- |
| `title` | 文章标题，会显示在浏览器标签页 | `title: 如何用好 Docker` |
| `date` | 发布日期，方便日后按时间归档 | `date: 2026-12-29` |
| `tags` | 标签数组，主题升级时可用于分类页 | `tags: [vuepress, 写作]` |

默认主题会读取 `title`；`date` / `tags` 是本博客约定的字段，先写上，日后接入
[vuepress-theme-hope](https://theme-hope.vuejs.press/zh/) 等博客主题时可直接复用。

## 4. 目录组织建议

```text
docs/
├── README.md          # 首页
├── about.md           # 关于我
└── guide/             # 一个栏目一个文件夹
    ├── README.md      # 栏目首页
    └── *.md           # 该栏目下的文章
```

文章多了以后按主题新建文件夹，如 `docs/frontend/`、`docs/backend/`，并在
`config.ts` 的 `sidebar` 里为每个新目录加一组配置。

## 5. 发布前检查

```bash
npm run docs:build   # 构建到 docs/.vuepress/dist（该目录不要提交到 git）
npm run docs:preview # 本地预览构建产物，确认无模板报错、链接无误
```

构建通过后提交代码到 GitHub，即可自动部署，详见
[部署到 GitHub Pages](/guide/deploy-github-pages.md)。

::: warning 注意
侧边栏里引用的文件必须真实存在；链接写错文件名（大小写、拼写）会导致构建报错。
新增文章后记得同步更新 `config.ts` 的 `sidebar`。
:::
