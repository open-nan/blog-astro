# Astro Blog

一个基于 Astro 构建的现代化博客系统，支持 Markdown 渲染，包含完整的博客功能。

## 功能特性

- 📝 Markdown 文章支持
- 🏠 首页文章列表
- 📂 文章分类页面
- 🏷️ 标签页面
- 📱 响应式设计
- ⚡ 快速加载性能
- 🔧 易于扩展

## 快速开始

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

## 项目结构

```
src/
├── content/
│   ├── blog/          # 博客文章
│   └── config.ts      # 内容配置
├── layouts/           # 页面布局
├── pages/             # 页面路由
├── components/        # 可复用组件
└── styles/            # 样式文件
```

## 添加新文章

在 `src/content/blog/` 目录下创建 `.md` 或 `.mdx` 文件，使用以下格式：

```markdown
---
title: "文章标题"
description: "文章描述"
pubDate: 2024-01-01
author: "作者名"
category: "分类名"
tags: ["标签1", "标签2"]
---

文章内容...
```