---
title: Markdown 语法展示
date: 2026-12-29
category:
  - 工具链
tags:
  - markdown
---

# Markdown 语法展示

本页汇总技术博客最常用的语法，照着抄就能用。VuePress 在标准 Markdown 之上
额外支持提示容器、代码高亮行标记等增强语法。

## 代码块

```ts
// 带语言标注的代码块会自动语法高亮
function greet(name: string): string {
  return `Hello, ${name}!`
}

console.log(greet('VuePress'))
```

```bash
npm install
npm run docs:dev
```

可以给某一行加高亮标记（在行尾加 `// [!code highlight]`，由 Shiki 高亮器处理）：

```ts
const app = createApp()
app.mount('#app') // [!code highlight]
```

## 提示容器

用 `:::` 加类型即可渲染带图标的提示框：

::: tip 提示
这是小贴士，用于补充说明。
:::

::: warning 警告
这是警告，用于强调需要先确认的事项，例如删除操作前请备份。
:::

::: danger 危险
这是高危提示，用于不可逆操作。
:::

::: details 点击展开详情
默认折叠的内容，适合放可选阅读材料、长日志等。
:::

::: info 信息
这是信息块，适合放背景知识。
:::

## 表格

| 命令 | 说明 |
| --- | --- |
| `npm run docs:dev` | 启动开发服务器 |
| `npm run docs:build` | 构建静态站点 |
| `npm run docs:preview` | 预览构建产物 |

## 任务列表

- [x] 安装依赖
- [x] 写第一篇文章
- [ ] 部署到 GitHub Pages
- [ ] 绑定自定义域名（可选）

## 图片与链接

站点图片放在 `docs/.vuepress/public/images/` 下，引用时用绝对路径：

```md
![示意图](/images/hero.svg)
```

![示意图](/images/hero.svg)

站内链接直接写文件路径即可，VuePress 会自动处理并在构建时校验：

```md
[查看部署教程](/toolchain/deploy/deploy-github-pages.md)
```

## 引用与强调

> 能用引用块的地方，说明这段话值得被单独摘出来看。

行内可用 **加粗**、*斜体*、`行内代码`，以及 [站外链接](https://vuepress.vuejs.org/)。
