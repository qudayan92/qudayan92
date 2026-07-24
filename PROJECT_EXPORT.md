# 项目导出文档

## 明睿博客 · Portfolio Next

> 全栈个人作品集 + 博客系统 | Next.js 16 + Prisma + PostgreSQL + Tailwind 4

---

## 一、项目概述

本项目是一个全栈个人作品集与博客系统，基于 **Next.js 16 App Router** 构建，支持文章发布、作品集管理、访问统计、全文搜索和 RSS 订阅。管理员可登录后台进行内容管理，前台面向读者展示文章内容。

- **本地开发目录**: `E:\obsidian-blog\portfolio-next\`
- **Git 仓库**: `git@github.com:qudayan92/qudayan92.git`（GitHub 仓库名已改为 `qudayan92`）
- **当前分支**: `main`（HEAD: `c90bdd6`）

---

## 二、技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Next.js (App Router) | 16.2.6 |
| 语言 | TypeScript | ^5 |
| 数据库 | PostgreSQL | — |
| ORM | Prisma 7 | ^7.8.0 |
| 数据库适配器 | PrismaPg | ^7.8.0 |
| 鉴权 | iron-session + bcryptjs | ^8.0.4 / ^3.0.3 |
| Markdown 渲染 | react-markdown + rehype-highlight + remark-gfm | ^10.1.0 |
| 样式 | Tailwind CSS v4 (paper 暖色调) | ^4 |
| RSS 生成 | feed | ^5.2.1 |
| 表单验证 | zod | ^4.4.3 |
| 运行时 | Node.js / npm | — |
| 部署平台 | Railway | — |

---

## 三、项目结构

```
portfolio-next/
├── app/
│   ├── layout.tsx              # 全局布局
│   ├── page.tsx                # 首页
│   ├── globals.css             # 全局样式
│   ├── posts/
│   │   ├── page.tsx            # 文章列表页
│   │   └── [slug]/page.tsx     # 文章详情页
│   ├── works/
│   │   ├── page.tsx            # 作品列表页
│   │   └── [slug]/page.tsx     # 作品详情页
│   ├── search/page.tsx         # 全文搜索页
│   ├── rss.xml/route.ts        # RSS 订阅
│   ├── admin/
│   │   ├── layout.tsx          # 后台布局
│   │   ├── page.tsx            # 后台首页
│   │   ├── login/page.tsx      # 登录页
│   │   ├── posts/
│   │   │   ├── page.tsx        # 文章管理列表
│   │   │   ├── new/page.tsx    # 新建文章
│   │   │   ├── [id]/page.tsx   # 编辑文章
│   │   │   └── PostForm.tsx    # 文章表单组件
│   │   └── works/
│   │       ├── page.tsx        # 作品管理列表
│   │       ├── new/page.tsx    # 新建作品
│   │       ├── [id]/page.tsx   # 编辑作品
│   │       └── WorkForm.tsx    # 作品表单组件
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts  # 登录 API
│   │   │   └── logout/route.ts # 登出 API
│   │   ├── posts/[id]/route.ts # 文章 CRUD
│   │   ├── posts/route.ts
│   │   ├── works/[id]/route.ts # 作品 CRUD
│   │   ├── works/route.ts
│   │   └── track/route.ts      # 访问统计 API
│   └── generated/prisma/       # Prisma 自动生成代码
├── lib/
│   ├── prisma.ts               # Prisma 客户端（带连接适配）
│   ├── auth.ts                 # 会话管理 + 密码哈希
│   └── markdown.tsx            # Markdown 渲染组件
├── prisma/
│   ├── schema.prisma           # 数据库 Schema
│   └── seed.ts                 # 数据初始化脚本
├── middleware.ts               # 访问统计中间件
├── next.config.ts              # Next.js 配置
├── tsconfig.json               # TypeScript 配置
├── postcss.config.mjs          # PostCSS 配置
├── eslint.config.mjs           # ESLint 配置
├── package.json                # 依赖与脚本
├── .env                        # 环境变量（本地开发）
├── .env.example                # 环境变量模板
├── README.md                   # 项目说明
├── DEPLOY_RAILWAY.md           # Railway 部署指引
├── AGENTS.md                   # Agent 规则（Next.js 16 特殊说明）
└── CLAUDE.md                   # Claude 配置入口
```

---

## 四、数据库 Schema

### 模型关系

```
User (1) ──< Post
User (1) ──< Work
Tag (M) ──< PostTag ──< Post
Tag (M) ──< WorkTag ──< Work
Post (1) ──< PostView
```

### 数据表

| 表名 | 说明 |
|------|------|
| `User` | 用户表（admin + editor 角色） |
| `Post` | 文章表（标题、内容、摘要、封面、发布时间、浏览量） |
| `Work` | 作品表（标题、描述、技术栈、链接、封面） |
| `Tag` | 标签表（名称、slug） |
| `PostTag` | 文章-标签关联（复合主键） |
| `WorkTag` | 作品-标签关联（复合主键） |
| `PostView` | 文章访问记录（IP、User-Agent、来源、访问时间） |

### 枚举

- `Role`: `ADMIN` | `EDITOR`

---

## 五、路由列表（21 条）

### 公开路由

| 路径 | 说明 |
|------|------|
| `/` | 首页 |
| `/posts` | 文章列表 |
| `/posts/[slug]` | 文章详情 |
| `/works` | 作品列表 |
| `/works/[slug]` | 作品详情 |
| `/search` | 全文搜索 |
| `/rss.xml` | RSS 订阅源 |

### 后台路由

| 路径 | 说明 |
|------|------|
| `/admin/login` | 登录页 |
| `/admin` | 后台首页 |
| `/admin/posts` | 文章管理 |
| `/admin/posts/new` | 新建文章 |
| `/admin/posts/[id]` | 编辑文章 |
| `/admin/works` | 作品管理 |
| `/admin/works/new` | 新建作品 |
| `/admin/works/[id]` | 编辑作品 |

### API 路由

| 路径 | 方法 | 说明 |
|------|------|------|
| `/api/auth/login` | POST | 登录 |
| `/api/auth/logout` | POST | 登出 |
| `/api/posts` | GET | 获取文章列表 |
| `/api/posts/[id]` | GET/PUT/DELETE | 文章 CRUD |
| `/api/works` | GET | 获取作品列表 |
| `/api/works/[id]` | GET/PUT/DELETE | 作品 CRUD |
| `/api/track` | POST | 记录访问统计 |

---

## 六、安装与运行

### 本地开发

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量
cp .env.example .env
# 编辑 .env，填入 DATABASE_URL 和 SESSION_PASSWORD

# 3. 启动 PostgreSQL（本地用 Docker）
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:16

# 4. 数据库迁移
npx prisma migrate dev

# 5. 初始化数据（admin 用户 + 4 篇文章 + 1 个示例作品）
npm run db:seed

# 6. 启动开发服务器
npm run dev
```

访问 `http://localhost:3000` 查看前台，`http://localhost:3000/admin/login` 登录后台。

### 默认登录账户

- **邮箱**: `admin@qudayan.local`
- **密码**: `admin123`（首次登录后务必修改）

### 构建与部署

```bash
# 构建（验证所有 21 路由编译通过）
npm run build

# 启动生产服务器
npm run start
```

详见 [DEPLOY_RAILWAY.md](./DEPLOY_RAILWAY.md) 获取 Railway 部署完整指引。

---

## 七、种子数据

`npm run db:seed` 会创建以下数据：

### 管理员账户

- 邮箱: `admin@qudayan.local`
- 名称: 明睿
- 角色: ADMIN

### 文章（4 篇）

| Slug | 标题 | 标签 | 发布日期 |
|------|------|------|----------|
| `ming-rui-bo-ke` | 明睿博客 | obsidian, hugo | 2026-05-27 |
| `obsidian-git-workflow` | Obsidian + Git 写作工作流完全指南 | obsidian, git, hugo, 教程 | 2026-05-27 |
| `gong-zhong-yu-qing-jian-ce` | 公众舆情监测：从数据采集到智能分析 | 舆情, 数据分析, NLP, 人工智能 | 2026-05-27 |
| `markdown-guide` | Markdown 写作指南 | 教程 | 2026-05-27 |

### 作品（1 个）

| Slug | 标题 | 技术栈 |
|------|------|--------|
| `portfolio-site` | 个人作品集 + 博客 | Next.js, TypeScript, Prisma, PostgreSQL, Tailwind CSS, Railway |

---

## 八、核心功能说明

### 1. 文章管理
- 管理员后台 CRUD 文章
- Markdown 内容渲染（react-markdown + 代码高亮 + GFM 表格）
- 文章支持封面图、摘要、标签
- 自动生成 RSS 订阅

### 2. 作品管理
- 管理员后台 CRUD 作品
- 支持技术栈标签、外部链接、仓库链接

### 3. 访问统计
- 每次访问文章页自动记录到 `PostView` 表（IP、User-Agent、来源、时间）
- 通过中间件 `middleware.ts` 统一跟踪

### 4. 全文搜索
- `/search?q=关键词` 搜索文章标题和内容

### 5. 鉴权
- 基于 iron-session 的会话管理
- 两种角色：ADMIN（完全权限）和 EDITOR（受限权限）
- `requireAdmin()` 保护后台 API

---

## 九、部署指南

### Railway 一键部署

1. 在 GitHub 创建仓库 `qudayan92/portfolio-next`
2. 推送到 GitHub
3. 在 Railway 中选择 "Deploy from GitHub repo"
4. 添加 PostgreSQL 数据库
5. 配置环境变量：`DATABASE_URL`、`SESSION_PASSWORD`、`NEXT_PUBLIC_SITE_URL`
6. Railway 自动构建并部署

完整步骤见 [DEPLOY_RAILWAY.md](./DEPLOY_RAILWAY.md)。

---

## 十、环境变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `DATABASE_URL` | PostgreSQL 连接字符串 | `postgresql://user:pass@host:5432/db` |
| `SESSION_PASSWORD` | iron-session 加密密钥（≥32 字符） | 随机 64 位十六进制字符串 |
| `NEXT_PUBLIC_SITE_URL` | 站点基础 URL | `https://portfolio-next.up.railway.app` |

---

## 十一、变更日志

| 日期 | 变更 |
|------|------|
| 2026-05-27 | 项目初始化，Next.js 16 scaffold |
| 2026-05-27 | Prisma schema 设计完成，6 张表 |
| 2026-05-27 | 后台管理（文章/作品 CRUD）+ 鉴权实现 |
| 2026-05-27 | 明睿博客 4 篇文章迁移导入 |
| 2026-05-27 | 访问统计中间件 + RSS 订阅 |
| 2026-05-27 | 全文搜索 + Tailwind paper 主题 |
| 2026-05-27 | 构建验证通过（21 routes），推送到 GitHub |

---

## 十二、关联项目

- **明睿博客（Hugo）**: `E:\obsidian-blog\blog\` - 旧版静态博客，已迁移内容到此项目
- **归档**: `E:\Codexbook\` - 旧版 Hugo 配置与博客文档备份

---

*本文档由项目自动生成，如有变更请更新对应文件。*
