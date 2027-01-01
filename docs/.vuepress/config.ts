import { viteBundler } from '@vuepress/bundler-vite'
import { hopeTheme } from 'vuepress-theme-hope'
import { defineUserConfig } from 'vuepress'
import { fileURLToPath } from 'node:url'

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
 * 【站点信息】—— 上线前把这几处换成你自己的
 */
const SITE = {
  /** 站点标题（浏览器标签、导航栏） */
  title: 'Martin Blog',
  /** 站点描述（SEO meta description） */
  description: '记录学习与实践的技术博客',
  /** 你的名字（文章页头、博客侧栏会显示） */
  author: 'Martin Keh',
  /** 你的 GitHub 主页 */
  authorUrl: 'https://github.com/James-ge',
  /** 你的邮箱 */
  email: 'geyingke@gmail.com',
  /** 站点公网地址（SEO / sitemap / feed 需要） */
  hostname: 'https://james-ge.github.io',
  /** 仓库地址（用于「在 GitHub 上编辑此页」链接） */
  repo: 'James-ge/James-ge.github.io',
  /** 品牌色（同时写入 styles/config.scss 的 $theme-color 与 head 的 theme-color） */
  themeColor: '#3eaf7c',
}

/**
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
  title: SITE.title,
  // 站点描述（用于 SEO meta description）
  description: SITE.description,
  // 页面语言
  lang: 'zh-CN',

  // GitHub Pages 子路径部署时修改这里，详见文件头注释
  base,

  head: [
    // favicon：文件位于 docs/.vuepress/public/images/favicon.svg
    ['link', { rel: 'icon', href: `${base}images/favicon.svg` }],
    ['meta', { name: 'theme-color', content: SITE.themeColor }],
  ],

  // 使用 Vite 打包器（VuePress 2 官方推荐，启动与热更新更快）
  bundler: viteBundler({
    viteOptions: {
      // 别名：让 markdown 里能统一用 `@components/xxx.vue` 引用自定义组件
      resolve: {
        alias: {
          '@components': fileURLToPath(new URL('./components', import.meta.url)),
        },
      },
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
    // ★ 站点部署域名：SEO / sitemap / feed 需要
    hostname: SITE.hostname,

    // 博主信息：文章页头与博客首页会显示
    author: {
      name: SITE.author,
      url: SITE.authorUrl,
    },

    // 左上角 Logo：文件位于 docs/.vuepress/public/images/logo.svg
    logo: '/images/logo.svg',

    // 仓库与「在 GitHub 上编辑此页」链接（Hope 内置 GitHub 编辑链接生成规则）
    repo: SITE.repo,
    docsDir: 'docs',
    docsBranch: 'main',
    editLink: true,

    // 页脚：站点 footer 文本 + 是否在普通页面显示页脚
    footer: 'Copyright © 2026 Martin Blog · Built with VuePress & vuepress-theme-hope',
    copyright: false,
    displayFooter: true,

    /**
     * 顶部导航栏：**一个导航项 = 一个顶级分类**
     *
     * 分类与目录一一对应（docs/frontend/ → /frontend/），
     * 分类页内部再分小分类（子目录），因此导航栏不需要下拉菜单：
     *   前端  →  /frontend/   （页内列出 CSS / JavaScript 等小分类）
     *   工具链 → /toolchain/  （页内列出 VuePress / 部署 等小分类）
     *
     * 新增分类 = 新建一个目录 + 在这里加一项。
     */
    navbar: [
      { text: '首页', link: '/' },
      { text: '前端', link: '/frontend/' },
      { text: '后端', link: '/backend/' },
      { text: '工具链', link: '/toolchain/' },
      { text: '随笔', link: '/essays/' },
      { text: '时间线', link: '/timeline/' },
      { text: '关于我', link: '/about.md' },
    ],

    /**
     * 侧边栏：**按目录结构自动生成**（structure），零维护
     *
     * - 每个分类目录下的 README.md 就是该分类/小分类的索引页，
     *   它的 frontmatter title 会作为侧边栏分组标题，README 本身作为分组链接
     * - 其余 .md 自动成为分组下的文章条目，按时间倒序排列
     * - 其它页面（首页 / 关于我 / 时间线 / 分类标签页）用 '/' 兜底关闭侧边栏
     */
    sidebar: {
      '/frontend/': 'structure',
      '/backend/': 'structure',
      '/toolchain/': 'structure',
      '/essays/': 'structure',
      '/': false,
    },

    // 博客区域展示的选项
    blog: {
      // 博主昵称与一句话介绍（显示在博客列表页右侧）
      name: SITE.author,
      description: '记录学习与实践，分享踩坑与收获',
      medias: {
        GitHub: SITE.authorUrl,
        Email: `mailto:${SITE.email}`,
      },
      // 每页文章数
      articlePerPage: 10,
      // 文章列表中展示的信息（去掉需要评论插件的 PageView 与固定的 Author）
      articleInfo: ['Date', 'Category', 'Tag', 'ReadingTime'],
    },

    // 主题插件：
    // - blog：开启后生成分类、标签、时间线与文章列表，文章信息取自 frontmatter 的 date / category / tags
    // - slimsearch：本地全文搜索（依赖已装 @vuepress/plugin-slimsearch）
    // - catalog：官方目录组件 <Catalog />，分类页用它渲染「小分类 + 其下文章」的目录树
    //   （插件只为"没有索引页的目录"自动补页面，已有 README.md 的目录不会被覆盖）
    plugins: {
      blog: true,
      slimsearch: true,
      catalog: true,
    },

    // 多语言说明：站点级 lang/title/description 已在文件顶部配置，单语言博客无需再写 locales；
    // 如需中英双语，按 '/'、'/en/' 在本主题配置中分别设置 locales 即可
  }),
})
