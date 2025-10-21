# GitHub Pages 部署指南

## 准备工作

1. 将代码推送到GitHub仓库
2. 在仓库设置中启用GitHub Pages

## 配置步骤

### 1. 更新站点URL

编辑 `astro.config.mjs` 文件，将站点URL更新为你的GitHub Pages地址：

```javascript
// 将YOUR_USERNAME替换为你的GitHub用户名，YOUR_REPO替换为仓库名
site: 'https://YOUR_USERNAME.github.io/YOUR_REPO'
```

例如：
- 如果仓库名为 `my-astro-blog`，用户名为 `john`
- 站点URL应为：`https://john.github.io/my-astro-blog`

### 2. 启用GitHub Pages

1. 进入GitHub仓库的 **Settings** 页面
2. 在左侧菜单中找到 **Pages**
3. 在 **Source** 部分选择 **GitHub Actions**
4. 保存设置

### 3. 推送代码触发部署

将代码推送到 `main` 分支后，GitHub Actions会自动开始部署：

```bash
git add .
git commit -m "配置GitHub Pages部署"
git push origin main
```

## 部署流程

GitHub Actions工作流包含以下步骤：

1. **Checkout** - 检出代码
2. **Setup Node.js** - 设置Node.js环境
3. **Install dependencies** - 安装依赖
4. **Build project** - 构建项目
5. **Upload artifact** - 上传构建产物
6. **Deploy to GitHub Pages** - 部署到GitHub Pages

## 查看部署状态

1. 在GitHub仓库中点击 **Actions** 标签
2. 查看最新的工作流运行状态
3. 部署完成后，访问你的GitHub Pages URL

## 自定义域名（可选）

如果你想使用自定义域名：

1. 在仓库根目录创建 `CNAME` 文件，内容为你的域名
2. 在DNS提供商处配置CNAME记录指向GitHub Pages
3. 在GitHub仓库设置中配置自定义域名

## 故障排除

### 构建失败
- 检查Node.js版本兼容性
- 确保所有依赖正确安装
- 查看构建日志中的错误信息

### 页面显示空白
- 检查站点URL配置是否正确
- 确认构建产物包含有效内容
- 检查浏览器控制台错误

### 资源加载失败
- 确保所有资源路径使用相对路径
- 检查CSS和JavaScript文件是否正确加载