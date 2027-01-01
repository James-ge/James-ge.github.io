---
title: 用目录树做博客的分类导航
date: 2026-12-30
category:
  - 工具链
tags:
  - vuepress
  - 主题定制
  - 导航
---

# 用目录树做博客的分类导航

这个博客的分类导航不是配置出来的，是**目录结构本身**。
写完这篇你就能照着改：新建一个目录，导航和页面自动就位。

## 设计目标

原始需求是三条：

1. 顶部导航按**单分类**组织，每个导航项就是一个分类
2. 分类页面内部还能再分**小分类**
3. 新增文章时不需要改任何配置

第 3 条是关键。如果每加一篇文章都要动 `config.ts`，早晚会和实际内容脱节。

## 目录即分类

```text
docs/
├── frontend/          # 顶级分类 → 导航栏「前端」
│   ├── README.md      # 分类首页（也作为侧边栏分组的标题与链接）
│   └── css/           # 小分类
│       ├── README.md
│       └── modern-css-layout.md
└── toolchain/         # 顶级分类 → 导航栏「工具链」
    └── deploy/
        └── deploy-github-pages.md
```

对应关系是固定的：

| 目录 | 页面路径 | 导航栏 |
| --- | --- | --- |
| `docs/frontend/` | `/frontend/` | 「前端」 |
| `docs/frontend/css/` | `/frontend/css/` | 不单独占导航位 |

于是「加一个小分类」= 新建一个目录 + 放一个 `README.md`；
「加一篇文章」= 放一个 `.md` 文件。**两者都不需要改配置。**

## 导航栏：一项一个分类

```ts
navbar: [
  { text: '首页', link: '/' },
  { text: '前端', link: '/frontend/' },
  { text: '后端', link: '/backend/' },
  { text: '工具链', link: '/toolchain/' },
  { text: '随笔', link: '/essays/' },
  { text: '时间线', link: '/timeline/' },
  { text: '关于我', link: '/about.md' },
]
```

这里刻意**不用下拉菜单**。Hope 的下拉项一旦有 `children`，父项就变成了一个按钮而不是链接
（见 `NavbarDropdown` 的实现：`children` 存在时渲染 `<button>`），
点「前端」不会进入分类页，反而多一次点击。
分类页里已经列出全部小分类，侧边栏也有完整树形结构，下拉菜单是冗余的。

## 侧边栏：用 structure 自动生成

```ts
sidebar: {
  '/frontend/': 'structure',
  '/backend/': 'structure',
  '/toolchain/': 'structure',
  '/essays/': 'structure',
  '/': false, // 首页、关于我、时间线等页面不显示侧边栏
}
```

`structure` 会让主题扫描目录结构生成树。关键在于它对 `README.md` 的处理：

- 目录里存在 `README.md` 时，它就是该分组的索引页，
  **它的 frontmatter `title` 直接作为侧边栏分组标题**
- 其余 `.md` 自动成为分组下的文章条目，按时间倒序排列

所以分组标题是可控的，不需要额外维护一份标题表。

### 索引页不要在侧边栏里出现两次

只用 `structure` 时，目录的 `README.md` 会**既当分组标题、又被当成一条列表项**，
侧边栏里于是出现两个「接口设计」——这是最容易困惑的一个坑。

官方主题用两个 frontmatter 字段解决（`@vuepress/theme-helper` 的解析逻辑）：

```yaml
---
title: 接口设计
index: false   # 该页不作为侧边栏条目出现
dir:
  link: true   # 分组标题变成可点击链接，指向本页
---
```

- `index: false` → 解析成文件条目时直接被丢弃
- `dir.link` → 解析成分组时，索引页被移出子项列表，同时分组标题渲染为链接
  （Hope 的 `SidebarGroup` 在有 `link` 时渲染 `<a>` + 一个独立的折叠按钮，
  既能点进去，也能展开收起）

官方文档站用的就是这一套，例如它的 `docs/zh/guide/layout/README.md`：

```yaml
---
title: 布局
icon: object-group
index: false
dir:
  order: 5
---
```

## 分类页：用主题官方组件渲染

页面排版不再自己造轮子，全部交给主题自带的组件。

**分类页**（如 `docs/backend/README.md`）用官方目录组件 `<Catalog />`，
它会渲染一棵「小分类 + 其下文章」的目录树，样式与官方文档站完全一致：

```md
---
title: 后端
article: false
index: false
dir:
  link: true
---

# 后端

服务端相关的记录：接口设计、数据存储、缓存与部署。

<Catalog />
```

**小分类页**（如 `docs/backend/api/README.md`）用官方文章列表 `<ArticleList />`，
日期 / 分类 / 标签 / 阅读时间 / 摘要 / 分页全是主题自带样式。
`ArticleList` 需要传入文章数组，这里用一个很薄的封装组件做按目录过滤，
放在 `docs/.vuepress/components/CategoryArticles.vue`：

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { usePage } from 'vuepress/client'
import { ArticleList, useArticles } from 'vuepress-theme-hope/blog'

const page = usePage()
const articles = useArticles()

// 当前页面所在目录，例如 /backend/api/ → 前缀 /backend/api/
const prefix = computed(() => {
  const path = page.value.path
  return path.slice(0, path.lastIndexOf('/') + 1)
})

const items = computed(() =>
  articles.value.items.filter((item) => item.path.startsWith(prefix.value)),
)
</script>

<template>
  <ArticleList :items="items" />
</template>
```

页面里这样用：

```md
<script setup>
import CategoryArticles from '@components/CategoryArticles.vue'
</script>

<CategoryArticles />
```

封装只用了主题**公开导出**的 API（`vuepress-theme-hope/blog`），
没有改动主题源码，升级主题时不会冲突。

## 几个容易踩的坑

### 1. 索引页要排除在文章之外

`README.md` 会被主题当成普通文章，从而出现在 `/article/`、时间线、标签页里。
解决办法是 frontmatter 加一行：

```yaml
article: false
```

### 2. `catalog` 插件不会和 README 撞路径

主题默认开启 `catalog` 插件，它会为目录生成目录页。
但插件内部有「该目录是否已有页面」的判断：**目录里已经有索引页的，它不会重复生成**，
所以两者不会撞车，可以放心使用官方 `<Catalog />`。

### 3. 文章要放进小分类目录

`<Catalog />` 的目录树按目录层级组织文章，
直接把 `.md` 丢在分类根目录（如 `docs/backend/xxx.md`）不会出现在目录树里。
约定：**一篇文章 = 一个小分类目录下的一个 `.md`**。

### 4. 链接写 `.md` 还是 `.html`

配置里的链接写 `/about.md` 或 `/about.html` 都能解析，
但**手写 `<a href>` 时必须用真实路径**（带 `.html`），
否则静态服务器上会 404。

## 写新文章的完整流程

```text
1. 在对应的小分类目录下新建 xxx.md
2. frontmatter 写 title / date / category / tags
3. 保存，刷新页面即可看到
```

配置一个字都不用改。
