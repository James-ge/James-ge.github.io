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

过去写一个页面要靠浮动、清除浮动、百分比宽度互相嵌套才能把布局撑起来。
现在这些历史包袱大部分可以退休了，主流浏览器对布局相关能力的支持已经相当完整。
下面按「什么时候用哪个」把常用的方案理一遍。

## 1. Flexbox：一维布局

Flexbox 解决的是**一个方向上**的元素排列与对齐问题。
它的核心概念是主轴（main axis）与交叉轴（cross axis），一旦确定了 `flex-direction`，
主轴就确定了，剩下的对齐属性都围绕主轴展开。

```css
.toolbar {
  display: flex;
  align-items: center;   /* 交叉轴对齐 */
  justify-content: space-between; /* 主轴分布 */
  gap: 12px;
}
```

几个容易踩的点：

- `justify-content` 管主轴，`align-items` 管交叉轴，两者写反是新手最常见的困惑来源。
- Flex 项默认 `flex-shrink: 1`，长文本不换行时会把容器撑破。
  给需要收缩的项加 `min-width: 0` 才能真正允许它缩小。
- `gap` 已经得到广泛支持，不必再靠 `margin`  hack 出间距。

## 2. Grid：二维布局

Grid 天生是二维的，行列都能显式定义，所以「左边一栏、右边一栏」这种结构用它最省事。

```css
.layout {
  display: grid;
  grid-template-columns: minmax(220px, 260px) 1fr;
  gap: 24px 32px;
}
```

`minmax()` 配合 `fr` 是处理「侧边栏宽度要固定但不能小于某个值」的标准写法：

```css
grid-template-columns: minmax(220px, 260px) minmax(0, 1fr);
```

第二个 `minmax(0, 1fr)` 里的 `0` 很关键：默认的 `1fr` 其实是 `minmax(auto, 1fr)`，
`auto` 会让子项的最小内容宽度撑开轨道，长代码块就会把布局顶破。

需要跨越列时用 `grid-column: 1 / -1`；需要按内容自动分配高度时用 `grid-auto-rows: minmax(0, auto)`。

## 3. 容器查询：组件级响应式

媒体查询问的是「视口多宽」，容器查询问的是「**我所在的容器**多宽」。
对于可复用的组件，这才是真正好用的响应式单位。

```css
.card-host {
  container-type: inline-size;
  container-name: card;
}

@container card (min-width: 420px) {
  .card {
    grid-template-columns: 120px 1fr;
  }
}
```

注意 `container-type: inline-size` 只在**行内方向**建立查询容器，
容器自身的高度不会参与计算，因此不会产生循环依赖。
容器查询不能查询自身，只能查询祖先容器。

## 怎么选

| 场景 | 选择 |
| --- | --- |
| 一行内的按钮、标签、输入框 | Flexbox |
| 整页分栏、卡片墙、仪表盘 | Grid |
| 组件要适配「放在哪都行」 | 容器查询 + Grid/Flex |

两者并不互斥，实际工程里最常见的组合是：
外层 Grid 负责页面骨架，内层 Flex 负责组件内部的对齐，
再用容器查询把组件切换到窄容器时的紧凑形态。
