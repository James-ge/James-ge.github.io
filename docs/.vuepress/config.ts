import { viteBundler } from '@vuepress/bundler-vite'
import { hopeTheme } from 'vuepress-theme-hope'
import { defineUserConfig } from 'vuepress'

/**
 * ============================================================
 * VuePress 主配置（博客改造只需改动本文件即可）
 * 当前主题：vuepress-theme-hope 2.0.0-rc.112
 * - 导航/侧边栏分组用 `children`（Hope 经典写法，与官方默认主题的 `items` 不同）
 * - 本地搜索用主题内置的 slimsearch，博客功能用 `plugins.blog: true` 开启
 * 文档：https://theme-hope.vuejs.press/zh/
 *
 * 从官方默认主题迁移的说明见项目根目录 README.md；
 * 默认主题版备份在 ../vuepress-blog-backup-default-theme/
 * ============================================================
 *
 * 【部署到 GitHub Pages 时必改的几处】
 * - hostname：改成你的站点地址，如 https://<用户名>.github.io
 * - repo / docsDir：改成你的仓库与文档目录（本项目为 docs）
 * - base：GitHub Actions 会按仓库名自动推导（用户站点 '/'，项目站点 '/<仓库名>/'），
 *   一般无需手动改；本地构建到子路径时用环境变量覆盖，如 VUEPRESS_BASE=/my-blog/
 *   若已绑定自定义域名在根路径访问，在 Actions 中删掉推导步骤并把这里写死为 '/'
 */
const base = process.env.VUEPRESS_BASE ?? '/'

export default defineUserConfig({
  // 站点标题（显示在浏览器标签与导航栏）
  title: '我的技术博客',
  // 站点描述（用于 SEO meta description）
  description: '记录学习与实践的技术博客：前端、后端与工具链',
  // 页面语言
  lang: 'zh-CN',

  // GitHub Pages 子路径部署时修改这里，详见文件头注释
  base,

  head: [
    // favicon：文件位于 docs/.vuepress/public/images/favicon.svg
    ['link', { rel: 'icon', href: `${base}images/favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
  ],

  // 使用 Vite 打包器（VuePress 2 官方推荐，启动与热更新更快）
  bundler: viteBundler({
    viteOptions: {
      server: {
        host: '0.0.0.0',
        // 允许在线预览等非 localhost 域名访问开发服务器；本地使用无影响
        allowedHosts: true,
      },
      ssr: {
        // 让 Vite 把 @vuepress/* 客户端代码打进 SSR 包内，否则其中的
        // @temp/* 别名在 Node 运行时无法解析（构建第二阶段会报错）
        noExternal: [/^@vuepress\//, 'vuepress'],
      },
    },
  }),

  theme: hopeTheme({
    // ★ 站点部署域名：TODO 改成你的 GitHub Pages 地址（SEO / sitemap / feed 需要）
    hostname: 'https://your-name.github.io',

    // 博主信息：TODO 改成你的名字与主页；文章页头与博客首页会显示
    author: {
      name: 'Your Name',
      url: 'https://github.com/your-name',
    },

    // 左上角 Logo：文件位于 docs/.vuepress/public/images/logo.svg
    logo: '/images/logo.svg',

    // 仓库与「在 GitHub 上编辑此页」链接（Hope 内置 GitHub 编辑链接生成规则）
    // TODO: 改成你自己的仓库，例如 'your-name/your-name.github.io'
    repo: 'your-name/your-name.github.io',
    docsDir: 'docs',
    docsBranch: 'main',
    editLink: true,

    // 页脚：站点 footer 文本 + 是否在普通页面显示页脚
    footer: 'Copyright © 2026 我的技术博客 · Built with VuePress & vuepress-theme-hope',
    copyright: false,
    displayFooter: true,

    // 顶部导航栏：新增栏目时在这里加一项即可；带 children 的项会渲染为下拉菜单
    navbar: [
      { text: '首页', link: '/' },
      {
        text: '指南',
        children: [
          { text: '指南首页', link: '/guide/' },
          { text: '快速开始：如何写文章', link: '/guide/getting-started.md' },
          { text: 'Markdown 语法展示', link: '/guide/markdown-showcase.md' },
          { text: '部署到 GitHub Pages', link: '/guide/deploy-github-pages.md' },
        ],
      },
      // 博客列表相关页面由 plugins.blog 自动生成：分类 /category/、标签 /tag/、时间线 /timeline/
      { text: '分类', link: '/category/' },
      { text: '时间线', link: '/timeline/' },
      { text: '关于我', link: '/about.md' },
    ],

    // 侧边栏：按目录分组，新增文章后把文件名加进 children 即可出现在侧边栏
    sidebar: {
      '/guide/': [
        {
          text: '入门指南',
          collapsible: false,
          children: [
            '/guide/README.md',
            '/guide/getting-started.md',
            '/guide/markdown-showcase.md',
            '/guide/deploy-github-pages.md',
          ],
        },
      ],
    },

    // 主题插件：
    // - blog：开启后生成分类、标签、时间线与文章列表，文章信息取自 frontmatter 的 date / category / tags
    // - slimsearch：本地全文搜索（依赖已装 @vuepress/plugin-slimsearch）
    plugins: {
      blog: true,
      slimsearch: true,
    },

    // 多语言说明：站点级 lang/title/description 已在文件顶部配置，单语言博客无需再写 locales；
    // 如需中英双语，按 '/'、'/en/' 在本主题配置中分别设置 locales 即可
  }),
})
