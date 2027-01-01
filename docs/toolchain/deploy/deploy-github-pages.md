---
title: 部署到 GitHub Pages（免费公网访问）
date: 2026-12-29
category:
  - 工具链
tags:
  - github-pages
  - 部署
---

# 部署到 GitHub Pages（免费公网访问）

本博客使用 **GitHub Actions 自动部署**：每次推送到 `main` 分支，
GitHub 就会自动构建并发布，无需手动上传构建产物。这是目前 VuePress 官方
推荐的部署方式。

## 前提

- 已安装 [Git](https://git-scm.com/downloads) 与 Node.js ≥ 20（推荐 22 LTS）
- 已有 GitHub 账号

## 方案 A：用户站点（推荐，域名最干净）

仓库名直接命名为 `<你的用户名>.github.io`，站点地址即
`https://<你的用户名>.github.io/`，无需改 `base` 配置（保持默认 `'/'`）。

## 方案 B：项目站点

仓库名随意，如 `my-blog`，地址为 `https://<你的用户名>.github.io/my-blog/`。
此时需要把 `docs/.vuepress/config.ts` 顶部的 `base` 改为：

```ts
base: '/my-blog/', // 换成你的仓库名，两边斜杠不能漏
```

::: warning
`base` 与仓库名不一致是 GitHub Pages 部署最常见的翻车原因：页面能打开但
样式、图片全部 404。改完务必本地重新构建确认。
:::

## 完整步骤

### 1. 本地构建验证

```bash
npm install
npm run docs:build
```

构建成功会在 `docs/.vuepress/dist` 生成静态文件（该目录已在 `.gitignore` 中忽略）。

### 2. 推送到 GitHub

```bash
git init
git add .
git commit -m "init: VuePress 博客初始化"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

### 3. 开启 Pages（Actions 方式发布）

1. 打开仓库主页 → **Settings** → 左侧 **Pages**
2. **Build and deployment** 来源选择 **GitHub Actions**
3. 本项目已内置 `.github/workflows/deploy.yml`，推送后会自动触发一次构建；
   也可在 **Actions** 页点 **Run workflow** 手动触发
4. 等待约 1–3 分钟，Actions 出现绿勾后，在仓库首页右侧 **Environments → github-pages**
   或 Settings → Pages 页面查看站点地址，打开即是你的博客

### 4. 后续发文章

以后每次写完文章只需：

```bash
git add .
git commit -m "post: 新增文章标题"
git push
```

GitHub Actions 会自动重新构建发布，约一两分钟后刷新即可看到新文章。

## 可选：自定义域名

1. 在域名服务商处添加一条指向 `<用户名>.github.io` 的 CNAME 记录
2. 在仓库 Settings → Pages → Custom domain 填入域名并保存
3. 等待 DNS 生效后勾选 **Enforce HTTPS**

::: tip
使用自定义域名时，`base` 保持 `'/'` 即可，与方案 A 相同。
:::

## 常见问题

**Q：推送后 Actions 报错，页面打不开？**
先看 Actions 日志：多半是 `npm install` 版本问题或 Markdown 语法错误。
本地跑通 `npm run docs:build` 再推送，可以拦截绝大多数问题。

**Q：页面有内容但没样式 / 图片 404？**
项目站点忘记改 `base`，按上方方案 B 修改后重新推送。

**Q：`docs/.vuepress/dist` 要提交吗？**
不要。构建产物由 Actions 在云端生成，本地 `.gitignore` 已忽略该目录。

### 线上显示的是 README，不是网站（最隐蔽的一种翻车）

症状：Actions 全部绿勾，但打开 `https://<用户名>.github.io/` 看到的却是
**仓库首页的 README 排版**，而且 `/frontend/`、`/timeline/` 等路径全部 404。

原因：仓库 Settings → Pages → **Build and deployment → Source** 还是
**"Deploy from a branch"（legacy 模式）**。此时 GitHub 会用 Jekyll 渲染
**仓库根目录**，把 `README.md` 当作 `index.html` 发布出去；这个发布发生在
Actions 部署之后，会把真正构建好的 VuePress 产物**覆盖**掉。

更坑的是：legacy 模式下 Pages API **依然接受** Actions 上传的产物，
所以工作流会显示成功——于是出现「全绿但线上是错的」这种静默失败。

排查与修复：

```bash
# 查看当前的发布模式（build_type 应为 workflow）
curl -s -H "Authorization: Bearer <你的 token>" \
  https://api.github.com/repos/<用户名>/<仓库名>/pages | grep build_type
```

1. Settings → Pages → Build and deployment → Source 改为 **GitHub Actions**
2. **重新触发一次工作流**（Actions → Run workflow）——只改设置不会立刻生效，
   旧的 Jekyll 版本还在服务
3. 刷新前建议强制刷新（Ctrl/Cmd + Shift + R）：Pages 走 Fastly CDN，
   页面缓存最长 10 分钟

本仓库的工作流已内置两道防线，避免同类问题再次静默发生：

- `Verify build output`：上传前确认产物确实是 VuePress 页面
- `Verify live site`：发布后回源校验线上真的在提供 VuePress 产物，
  不符就让 job 显式失败（校验时带随机查询串穿透 CDN 缓存）

