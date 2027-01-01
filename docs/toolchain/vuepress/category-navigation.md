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
分类页里已经有小分类卡片，侧边栏也有完整树形结构，下拉菜单是冗余的。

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

`'structure'` 会让主题扫描目录结构生成树。关键在于它对 `README.md` 的处理：

- 目录里存在 `README.md` 时，它就是该分组的索引页，
  **它的 frontmatter `title` 直接作为侧边栏分组标题**，README 本身成为分组链接
- 其余 `.md` 自动成为分组下的文章条目，按时间倒序排列
- `frontmatter.index: false` 可以让某个页面不出现在侧边栏

所以分组标题是可控的，不需要额外维护一份标题表。

## 分类页：自动列出文章与小分类

分类页的「小分类卡片 + 文章列表」由一个自定义组件渲染，
放在 `docs/.vuepress/components/SectionIndex.vue`：

```md
<script setup>
import SectionIndex from '@components/SectionIndex.vue'
</script>

# 前端

<SectionIndex />
```

组件靠两件事推导内容：

1. **当前页面所在目录** —— `page.path` 去掉最后一段就是前缀，
   `/frontend/css/` 的前缀是 `/frontend/css/`
2. **主题的博客 store** —— `useArticles()` 拿到全部文章，
   按路径前缀过滤就得到本分类的文章

小分类卡片则是「前缀下的一级子目录」，
标题取自该子目录 `README.md` 的 frontmatter `title`，条数由文章数统计得出。

这里只用了主题**公开导出**的 API（`vuepress-theme-hope/blog`），
没有改动主题源码，升级主题时不会冲突。

## 几个容易踩的坑

### 1. 索引页要排除在文章之外

`README.md` 会被主题当成普通文章，从而出现在 `/article/`、时间线、标签页里。
解决办法是 frontmatter 加一行：

```yaml
article: false
```

### 2. 别和 `catalog` 插件撞路径

主题默认开启 `catalog` 插件，它会为每个目录生成一个目录页。
如果目录里已经有 `README.md`，两者的路径会撞车，构建直接报错。
这里显式关掉：

```ts
plugins: { catalog: false }
```

### 3. 链接写 `.md` 还是 `.html`

配置里的链接写 `/about.md` 或 `/about.html` 都能解析，
但**手写 `<a href>` 时必须用真实路径**（带 `.html`），
否则静态服务器上会 404。

## 写新文章的完整流程

```text
1. 在对应分类目录下新建 xxx.md
2. frontmatter 写 title / date / category / tags
3. （可选）在 frontmatter 里写 desc，给分类卡片一句描述
4. 保存，刷新页面即可看到
```

配置一个字都不用改。
