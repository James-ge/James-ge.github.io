<!--
  SectionIndex —— 分类页 / 小分类页的内容组件

  用法（在任意分类页或小分类页的 markdown 中）：

      <script setup>
      import SectionIndex from '@components/SectionIndex.vue'
      </script>

      <SectionIndex />

  组件完全依据「当前页面所在目录」推导内容，因此：
  - 目录即分类，新增文章只要放进对应目录，页面自动出现该文章
  - 分类页会列出下级小分类（子目录），小分类页只列自己的文章
  不依赖任何主题内部实现，只用主题公开导出的 API（vuepress-theme-hope/blog）
-->
<script setup lang="ts">
import { computed } from 'vue'
import { resolveRoute, usePage } from 'vuepress/client'
import { useArticles } from 'vuepress-theme-hope/blog'

interface SectionItem {
  path: string
  title: string
  date: string
  excerpt: string
  tags: string[]
}

interface SectionCard {
  path: string
  title: string
  count: number
  latest: string
}

const page = usePage()
const articles = useArticles()

/** 当前页面所在目录，例如 /frontend/css/ */
const prefix = computed(() => {
  const path = page.value.path
  return path.slice(0, path.lastIndexOf('/') + 1)
})

/** 当前目录下的文章（主题 store 已按时间倒序排好） */
const items = computed<SectionItem[]>(() =>
  articles.value.items
    .filter((item) => item.path.startsWith(prefix.value))
    .map((item) => ({
      path: item.path,
      title: item.info.title,
      date: formatDate(item.info.date),
      excerpt: toPlainText(item.info.excerpt ?? ''),
      tags: item.info.tag ?? [],
    })),
)

/** 直属小分类：由文章所在目录推断出的一级子目录 */
const sections = computed<SectionCard[]>(() => {
  const dirs = new Set<string>()

  for (const { path } of articles.value.items) {
    if (!path.startsWith(prefix.value)) continue
    const rest = path.slice(prefix.value.length)
    const index = rest.indexOf('/')
    if (index > 0) dirs.add(prefix.value + rest.slice(0, index + 1))
  }

  return [...dirs].map((dir) => {
    const inDir = articles.value.items.filter((item) =>
      item.path.startsWith(dir),
    )

    return {
      path: dir,
      // 小分类的显示名取自其索引页（README.md）的 frontmatter title
      title:
        resolveRoute(dir)?.meta?.title ??
        dir.replace(/\/$/, '').split('/').pop() ??
        '',
      count: inDir.length,
      latest: inDir[0]?.info.title ?? '',
    }
  })
})

/**
 * 日期格式化
 *
 * 固定按 UTC+8 渲染，保证服务端渲染与浏览器端结果一致（避免 hydration 不一致），
 * 也与国内读者的习惯一致。
 */
function formatDate(timestamp?: number): string {
  if (!timestamp) return ''

  const date = new Date(timestamp + 8 * 60 * 60 * 1000)

  return date.toISOString().slice(0, 10)
}

/**
 * 摘要转纯文本
 *
 * 主题的 excerpt 是 HTML 片段，直接 v-html 插入会带上代码块，
 * 而复制代码插件会在客户端往代码块里插入按钮，导致 SSR 与客户端 DOM 不一致。
 * 这里只取第一段文字并去掉行内标签，服务端与客户端结果完全一致。
 */
function toPlainText(html: string): string {
  const firstParagraph = html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? ''

  const text = firstParagraph
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()

  return text.length > 110 ? `${text.slice(0, 110)}…` : text
}
</script>

<template>
  <div class="section-index">
    <div v-if="sections.length" class="section-cards">
      <a
        v-for="section in sections"
        :key="section.path"
        class="section-card"
        :href="section.path"
      >
        <span class="section-card-title">{{ section.title }}</span>
        <span class="section-card-count">{{ section.count }} 篇文章</span>
        <span v-if="section.latest" class="section-card-latest">
          最新 · {{ section.latest }}
        </span>
      </a>
    </div>

    <ul v-if="items.length" class="section-articles">
      <li v-for="item in items" :key="item.path" class="section-article">
        <div class="section-article-meta">
          <time class="section-article-date">{{ item.date }}</time>
          <span v-for="tag in item.tags" :key="tag" class="section-article-tag">
            {{ tag }}
          </span>
        </div>

        <a class="section-article-title" :href="item.path">{{ item.title }}</a>

        <p v-if="item.excerpt" class="section-article-excerpt">
          {{ item.excerpt }}
        </p>
      </li>
    </ul>

    <p v-else class="section-empty">这个分类还没有文章，写一篇就会出现在这里。</p>
  </div>
</template>
