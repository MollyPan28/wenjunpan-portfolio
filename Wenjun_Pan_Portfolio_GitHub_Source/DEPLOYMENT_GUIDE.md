# wenjunpan.com 独立部署指南

本项目已经从 ChatGPT Sites 专用结构迁移为标准 React + Vite 静态网站。
源码不依赖 ChatGPT Sites，可以部署到 Cloudflare Pages、Vercel 或其他
支持静态网站的平台。

## 推荐方案：Cloudflare Pages

Cloudflare Pages 更适合作为当前方案，因为它提供全球 CDN、自定义域名、
自动 HTTPS 和免费的 Git 自动部署。需要注意：它仍然不是中国大陆境内
托管，无法承诺所有大陆网络都始终稳定；若以后需要境内节点，通常还需要
备案并使用国内云服务。

### 第一步：上传到 GitHub

1. 登录 GitHub，创建一个空仓库，例如 `wenjunpan-portfolio`。
2. 不要勾选自动创建 README、License 或 `.gitignore`。
3. 在本项目目录运行：

```bash
git remote add origin https://github.com/你的用户名/wenjunpan-portfolio.git
git branch -M main
git push -u origin main
```

也可以直接把 `Wenjun_Pan_Portfolio_Source.zip` 解压后，通过 GitHub 网页
上传所有文件。

### 第二步：在 Cloudflare Pages 部署

1. 登录 Cloudflare Dashboard。
2. 打开 **Workers & Pages**。
3. 选择 **Create application → Pages → Connect to Git**。
4. 授权 GitHub，并选择 `wenjunpan-portfolio` 仓库。
5. 使用以下配置：

| 配置项 | 值 |
|---|---|
| Production branch | `main` |
| Framework preset | `Vite` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 留空 |

6. 点击 **Save and Deploy**。
7. 部署完成后，先打开 Cloudflare 提供的 `*.pages.dev` 地址，检查网站。

### 第三步：绑定 wenjunpan.com

由于 `wenjunpan.com` 是根域名，Cloudflare Pages 要求该域名成为同一
Cloudflare 账户中的 Zone，并使用 Cloudflare 分配的名称服务器。

1. 在 Cloudflare 首页选择 **Add a domain / Add a site**。
2. 输入 `wenjunpan.com`，选择 Free plan。
3. Cloudflare 会分配两个名称服务器，例如：
   - `xxxx.ns.cloudflare.com`
   - `yyyy.ns.cloudflare.com`
4. 登录阿里云域名控制台。
5. 进入 **域名列表 → wenjunpan.com → 管理 → DNS 修改**。
6. 将当前 DNS 服务器替换为 Cloudflare 给出的两个名称服务器。
7. 回到 Cloudflare，等待域名状态变为 Active。
8. 进入 Pages 项目：
   **Custom domains → Set up a domain → wenjunpan.com**。
9. 同时添加 `www.wenjunpan.com`，并将其中一个设置为跳转到另一个。

更改名称服务器前，确认域名没有正在使用的企业邮箱或其他 DNS 服务。本域名
如果仅用于当前作品集，通常无需迁移其他记录。

### 第四步：验证

完成后检查：

- `https://wenjunpan.com`
- `https://www.wenjunpan.com`
- 浏览器地址栏显示 HTTPS 锁标志
- 手机和电脑均能加载照片
- 中英文切换正常
- 四个项目案例可以打开和关闭
- 经历模块可以展开和收起
- 联系方式卡片、复制邮箱和 LinkedIn 正常
- Resume、Poster 和 Paper PDF 均可打开

DNS 和 SSL 通常需要几分钟，极端情况下可能需要 24–48 小时。

## 备选方案：Vercel

1. 登录 Vercel，选择 **Add New → Project**。
2. 导入同一个 GitHub 仓库。
3. 使用：

| 配置项 | 值 |
|---|---|
| Framework preset | `Vite` |
| Build command | `npm run build` |
| Output directory | `dist` |

4. 部署完成后进入 **Settings → Domains**。
5. 添加 `wenjunpan.com` 和 `www.wenjunpan.com`。
6. Vercel 会显示项目对应的 A / CNAME / TXT 记录。
7. 在阿里云 **公网权威解析** 中添加 Vercel 显示的记录。

不要提前照抄网上的通用 IP；以 Vercel 项目 Domains 页面显示的记录为准。

## 后续更新网站

修改 `src/App.tsx`、`src/styles.css` 或 `public/` 中的文件后：

```bash
npm run build
git add .
git commit -m "Update portfolio"
git push
```

Cloudflare Pages 或 Vercel 会自动重新部署。`wenjunpan.com` 不会改变。

## 切换期间的安全做法

1. 保留原 ChatGPT Sites 网站和地址。
2. 先完成独立站部署，并检查 `*.pages.dev` 或 `*.vercel.app` 地址。
3. 再切换域名 DNS。
4. 确认 `wenjunpan.com` 正常工作后，再解除 ChatGPT Sites 的自定义域名绑定。

这样迁移过程中不会失去可访问的网站。
