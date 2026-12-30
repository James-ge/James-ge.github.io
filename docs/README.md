---
layout: Blog
home: true
title: 首页
heroText: 我的技术博客
tagline: 记录学习与实践，分享踩坑与收获 —— 把知识写下来，时间会记得
heroImage: /images/hero.svg
heroAlt: 我的技术博客
projects:
  - name: 快速开始：如何写文章
    desc: 新建文章、目录组织与 frontmatter 规范
    link: /guide/getting-started.md
    icon: article
  - name: Markdown 语法展示
    desc: 代码高亮、提示框、表格等常用语法速查
    link: /guide/markdown-showcase.md
    icon: article
  - name: 部署到 GitHub Pages
    desc: 用 GitHub Actions 自动发布到免费公网域名
    link: /guide/deploy-github-pages.md
    icon: link
footer: Copyright © 2026 我的技术博客 · Built with VuePress & vuepress-theme-hope
---

你好，我是这个博客的作者。首页以博客列表形式展示最新文章，
分类见 [/category/](/category/)，标签见 [/tag/](/tag/)，全部时间见 [/timeline/](/timeline/)。

::: tip
本页是 Hope 的博客首页（`layout: Blog`）。博主介绍与文章列表会自动生成；
想改成带 features 的项目首页，去掉 `layout: Blog` 并改用 `heroText / actions / features` 写法即可。
:::
