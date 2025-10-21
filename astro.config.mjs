import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // 配置为GitHub Pages的URL格式
  // 请将YOUR_USERNAME替换为你的GitHub用户名，YOUR_REPO替换为仓库名
  site: 'https://YOUR_USERNAME.github.io/YOUR_REPO',
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark'
    }
  }
});