# POCOCO Creator Product Selection

这是 POCOCO 红人寄件信息与产品选择网页的完整源码包。

## 上传到 GitHub

1. 在 GitHub 新建一个空仓库。
2. 打开本文件所在的 `pococo-github-upload` 文件夹。
3. 将文件夹**里面的全部文件和文件夹**上传到 GitHub 仓库根目录。
4. 不要只上传 `README.md`，也不要上传外层文件夹本身。

需要上传的内容：

- `app/`
- `components/`
- `lib/`
- `public/`（包含投影仪图片、碟片图片和视频）
- `scripts/`
- `.gitignore`
- `jsconfig.json`
- `next.config.mjs`
- `package.json`
- `pnpm-lock.yaml`
- `pnpm-workspace.yaml`
- `README.md`

请勿上传：

- `node_modules/`
- `.next/`
- `out/`
- `dist/`
- `.env` 或任何密码、密钥
- `site-v*.tar.gz`

## 生成公开网页

推荐使用 Vercel：

1. 登录 Vercel。
2. 选择 **Add New → Project**。
3. 导入刚上传的 GitHub 仓库。
4. Framework Preset 选择 **Next.js**。
5. 保持默认 Build Command，点击 **Deploy**。

部署完成后，Vercel 会生成一个任何人都可以打开的公开网址。

## 本地运行

```bash
pnpm install
pnpm dev
```

## 重要说明

- 红人选择结果只保存在其当前浏览器中，最后通过 Copy 按钮复制到邮件。
- 当前网页中的库存后台为预览界面，库存修改尚未连接在线数据库，因此不能跨设备永久保存。
- 如果需要真正可用的库存后台，需要后续连接数据库并设置管理员密码。
