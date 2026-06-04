# 部署到 Railway 完整指引

## 1. 准备工作（已完成）
- ✅ 项目代码: `E:\obsidian-blog\portfolio-next\`
- ✅ Prisma 6 表 schema: User / Post / Work / Tag / PostTag / WorkTag / PostView
- ✅ Next.js 16.2.6 + App Router + 自写 session 鉴权
- ✅ Tailwind 4 (paper 暖色调)

## 2. 创建 GitHub 仓库（用户操作，1 分钟）

打开 https://github.com/new ：

- **Owner**: qudayan92
- **Repository name**: `portfolio-next`
- **Description**: 个人作品集 + 博客（Next.js + Prisma）
- **Public / Private**: 选 Public（Railway 免费层需要）
- **不要**勾选 "Add a README file" / "Add .gitignore" / "Choose a license"（本地已有）

点 **"Create repository"**。

## 3. 推送代码到 GitHub（agent 操作）

```bash
cd E:\obsidian-blog\portfolio-next
git remote add origin https://github.com/qudayan92/portfolio-next.git
git branch -M main
git push -u origin main
```

如果弹出 GitHub 登录框，用浏览器登录 qudayan92 账号。

## 4. Railway 部署（用户操作，5 分钟）

打开 https://railway.app/ ：

1. 点 **"Login"** → **"Login with GitHub"** → 授权 qudayan92
2. 点 **"New Project"** → **"Deploy from GitHub repo"** → 选 `qudayan92/portfolio-next`
3. Railway 自动识别 Next.js，开始构建（首次约 2-3 分钟）

## 5. 添加 PostgreSQL（用户操作，1 分钟）

1. 在 Railway 项目页面点 **"+ New"** → **"Database"** → **"PostgreSQL"**
2. 等待 PostgreSQL 创建（约 30 秒）
3. 点 PostgreSQL service → **"Variables"** 标签 → 复制 `DATABASE_URL` 值

## 6. 配置环境变量（用户操作，1 分钟）

1. 回到 `portfolio-next` service → **"Variables"** 标签
2. 点 **"+ New Variable"** 添加：
   - `DATABASE_URL` = 第 5 步复制的值
   - `SESSION_PASSWORD` = 一个 64 位随机字符串（用 https://randomkeygen.com/ 生成）
   - `NEXT_PUBLIC_SITE_URL` = Railway 给的域名（形如 `https://portfolio-next-production.up.railway.app`）
3. Railway 会自动重新部署

## 7. 初始化数据库（agent 操作）

在本地执行（需要 railway CLI 或用 Railway 的在线 Shell）：

**方式 A：用 Railway 在线 Shell**
- 在 Railway 项目页面点 `portfolio-next` service → **"Shell"** 标签
- 在打开的终端里执行：
  ```bash
  npx prisma migrate deploy
  npx tsx prisma/seed.ts
  ```

**方式 B：本地连接 Railway 数据库（推荐）**
- 临时把 Railway 的 `DATABASE_URL` 复制到本地 `.env`
- 本地执行：
  ```bash
  cd E:\obsidian-blog\portfolio-next
  npx prisma migrate deploy
  npm run db:seed
  ```
- 把本地 `.env` 还原（不要提交到 Git）

## 8. 验证

打开 Railway 给的域名，应该看到：
- 首页（可能空，因为还没数据）
- `/admin/login` → 登录（admin@qudayan.local / admin123）
- 登录后能访问 `/admin/posts` 看到 seed 写入的 4 篇文章

## 9. 首次登录后立即改密码！

1. 登录后台
2. 暂时没有改密码 UI，需要手动执行 SQL：
   ```sql
   -- Railway 在线 Shell 里执行
   ```
   
   或者临时把 seed.ts 里的 `admin123` 改成新密码，重新 `npm run db:seed`。

## 后续维护

- **新增文章**：登录后台 → /admin/posts → "新建"
- **RSS 订阅**：`https://你的域名/rss.xml`
- **访问统计**：每次访问文章页自动写 PostView 表
- **全文搜索**：`https://你的域名/search?q=关键词`

## 自定义域名（可选）

1. 在 Railway 项目点 `portfolio-next` → **"Settings"** → **"Domains"** → **"Custom Domain"**
2. 输入你的域名（如 `blog.qudayan.com`）
3. 按提示去 DNS 提供商加 CNAME 记录
4. 等 5-10 分钟生效
