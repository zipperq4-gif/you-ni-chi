# 部署与分享（由你吃 / YOU-NI-CHI）

这个项目是 Vite + React 的纯前端静态站点，构建产物在 `dist/`，最适合用 Vercel / Netlify / GitHub Pages 一键部署获得可分享的公网链接。

## 方案 A：Vercel（推荐，最快拿到分享链接）

1. 把代码推到 GitHub（或 Gitee/GitLab）
2. 打开 https://vercel.com → Add New → Project → 选择仓库
3. 配置（一般自动识别）：
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. 点击 Deploy → 获得形如 `https://xxx.vercel.app` 的链接，直接分享即可

本仓库已包含 `vercel.json`，如果 Vercel 未自动识别，可直接按上述参数填写即可。

## 方案 B：Netlify（也很稳）

1. 把代码推到 GitHub（或其他 Git 远端）
2. 打开 https://app.netlify.com → Add new site → Import an existing project
3. 选择仓库，构建配置：
   - Build command: `npm run build`
   - Publish directory: `dist`

本仓库已包含 `netlify.toml`（含 `/* -> /index.html` 的 redirect），直接部署即可。

## 方案 C：GitHub Pages（免费，但需要开启 Pages）

1. 推到 GitHub 的 `main` 分支
2. GitHub 仓库 Settings → Pages：
   - Build and deployment → Source 选 GitHub Actions
3. 等待 Actions 跑完，会生成 Pages 链接

本仓库已内置 workflow：`.github/workflows/deploy-gh-pages.yml`。

## 本地临时分享（同一局域网）

如果只是同一 Wi‑Fi/同一局域网让同事体验：

```bash
npm run dev -- --host 0.0.0.0 --port 8082
```

终端会输出 `Network: http://<你的局域网IP>:<端口>/`，把这个链接发给同一网络的人即可。

