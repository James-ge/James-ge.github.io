<script setup lang="ts">
/**
 * 小分类页的「文章列表」
 *
 * 直接复用 Hope 主题官方的 ArticleList 组件（日期 / 分类 / 标签 / 阅读时间 / 摘要 / 分页
 * 全部走主题自带样式），只负责按「当前页面所在目录」过滤文章。
 *
 * 用法：在某个小分类目录的 README.md 里引入本组件并渲染即可
 * （引入方式与本仓库其它页面一致，走 @components 别名）。
 */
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

// 只取该目录（含子目录）下的文章，顺序沿用主题的日期倒序
const items = computed(() =>
  articles.value.items.filter((item) => item.path.startsWith(prefix.value)),
)
</script>

<template>
  <ArticleList :items="items" />
</template>
