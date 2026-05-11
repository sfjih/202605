# 个人简历与作品集（GitHub Pages）

静态单页站点：履历摘要、作品栅格（可筛选）、大图预览、本地 **Tweaks** 面板（密度 / 减少动效）。设计遵循 `DESIGN-SYSTEM.md` 与 [web-design-engineer](https://github.com/baoping2768/Web-Design-Engineer-Skill) 的审美与自检习惯。

## 本地预览

在项目根目录执行（需已安装 Python）：

```bash
python -m http.server 8765
```

浏览器打开 `http://127.0.0.1:8765/`。Windows 也可双击 `打开网站.bat`。

## 部署到 GitHub Pages

1. 在 GitHub **新建空仓库**（建议 **Public**，免费 Pages 更省心），不要勾选「添加 README」。
2. 在本文件夹下关联远程库并推送（将下面 `YOUR_USER` / `YOUR_REPO` 换成你的）：

   ```bash
   git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages**：
   - **Build and deployment → Source**：`Deploy from a branch`
   - **Branch**：`main`，文件夹 **`/`（root）**
   - 保存后等待 1～3 分钟。
4. 访问地址一般为：

   `https://YOUR_USER.github.io/YOUR_REPO/`

   若仓库名为 `YOUR_USER.github.io` 且放在用户主站规则下，则可能是 `https://YOUR_USER.github.io/`（根站）。

## 上架前要替换的内容

- `index.html` 中的姓名、邮箱、履历描述、联系信息。
- `images/` 目录：放入作品图，文件名与 `index.html` 里 `src` / `data-src` 保持一致；或使用新文件名并同步修改 HTML。

根目录下的 `.nojekyll` 用于关闭 Jekyll，避免静态资源被误处理。

## 可选：绑定你自己的域名

在 **Settings → Pages → Custom domain** 填入域名，按提示在域名服务商处添加 **CNAME** 或 **A 记录**。可在本目录添加无后缀的 `CNAME` 文件（仅一行，填如 `www.example.com`），或完全在 GitHub 后台配置。
