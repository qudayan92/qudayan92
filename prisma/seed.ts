// prisma/seed.ts
// 用途：初始化 admin 用户 + 迁移明睿博客 4 篇文章 + 1 个示例作品
// 运行：npm run db:seed

import 'dotenv/config';
import { PrismaClient } from '../app/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL ?? '' });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  const passwordHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@qudayan.local' },
    update: {},
    create: {
      email: 'admin@qudayan.local',
      name: '明睿',
      passwordHash,
      role: 'ADMIN',
    },
  });
  console.log(`✅ User: ${admin.email} (id=${admin.id})`);

  const tagNames = ['obsidian', 'hugo', 'git', '教程', '舆情', '数据分析', 'NLP', '人工智能'];
  const tags = await Promise.all(
    tagNames.map((name) =>
      prisma.tag.upsert({
        where: { slug: name },
        update: {},
        create: { name, slug: name },
      })
    )
  );
  const tagBySlug = Object.fromEntries(tags.map((t) => [t.slug, t]));
  console.log(`✅ Tags: ${tags.length} created`);

  const posts = [
    {
      slug: 'ming-rui-bo-ke',
      title: '明睿博客',
      excerpt: '第一篇自动发布的文章',
      content: `## 欢迎你试试水泥沙你是

这是 Obsidian 写作，通过 Git 自动发布到博客的第一篇文章。

整个流程全自动：写完保存 → Git push → GitHub Actions 构建 → 部署上线。

## 代码测试

\`\`\`python
print("Hello from Obsidian!")
\`\`\`
`,
      tagSlugs: ['obsidian', 'hugo'],
    },
    {
      slug: 'obsidian-git-workflow',
      title: 'Obsidian + Git 写作工作流完全指南',
      excerpt: '从零开始掌握 Obsidian 写作、Git 版本控制、Hugo 自动发布的全流程',
      content: `## 为什么选择这个组合

Obsidian 负责写作体验，Git 负责版本控制，Hugo 负责生成静态站点。三者各司其职，配合起来非常流畅。

整个流程：在 Obsidian 里写 Markdown → Git 提交 → 推送到 GitHub → GitHub Actions 自动构建 → 部署上线。全程不需要离开编辑器。

## Obsidian 写作技巧

### Markdown 基础

Obsidian 原生支持 Markdown，常用的语法：

| 功能 | 语法 | 效果 |
|------|------|------|
| 标题 | \`# ## ###\` | 一级到六级标题 |
| 粗体 | \`**文字**\` | **文字** |
| 斜体 | \`*文字*\` | *文字* |
| 代码 | \`\\\`code\\\`\` | \`code\` |
| 链接 | \`[文字](url)\` | 超链接 |

### 代码块

支持语法高亮：

\`\`\`python
def hello():
    print("Hello from Obsidian!")
\`\`\`

\`\`\`bash
git add .
git commit -m "新文章"
git push origin main
\`\`\`

### 双向链接

Obsidian 的核心功能。用 \`[[文章名]]\` 可以链接到仓库里的其他笔记，构建知识网络。

## Git 工作流

### 日常提交流程

\`\`\`bash
git add content/posts/
git commit -m "feat: 添加新文章"
git push origin main
\`\`\`

### 提交信息规范

- \`feat: 新文章标题\` – 新增内容
- \`fix: 修复错别字\` – 修正错误
- \`style: 调整排版\` – 格式调整
- \`chore: 更新配置\` – 杂项

## Hugo 本地预览

\`\`\`bash
hugo server -D
\`\`\`

## 自动化部署

本项目配置了 GitHub Actions，push 到 \`main\` 分支后自动：

1. 检出代码
2. 安装 Hugo
3. 构建站点
4. 部署到 GitHub Pages

整个过程大约 1-2 分钟。

## 总结

| 步骤 | 工具 | 耗时 |
|------|------|------|
| 写作 | Obsidian | 随心 |
| 提交 | Git | 10 秒 |
| 构建 | Hugo | 5 秒 |
| 部署 | GitHub Actions | 1-2 分钟 |
`,
      tagSlugs: ['obsidian', 'git', 'hugo', '教程'],
    },
    {
      slug: 'gong-zhong-yu-qing-jian-ce',
      title: '公众舆情监测：从数据采集到智能分析',
      excerpt: '系统梳理公众舆情监测的技术栈、工具链和分析方法论',
      content: `## 什么是舆情监测

舆情监测是指对互联网上公众言论和观点进行收集、分析、预警的系统化工作。从企业品牌管理到政府公共决策，舆情数据已经成为不可或缺的决策依据。

核心要素包含四个环节：**采集 → 处理 → 分析 → 预警**。

## 数据采集

### 数据源

| 类型 | 平台 | 特点 |
|------|------|------|
| 社交媒体 | 微博、小红书、抖音 | 传播速度快，情绪浓度高 |
| 新闻资讯 | 头条、腾讯新闻 | 权威性较强 |
| 问答社区 | 知乎、百度知道 | 深度讨论 |
| 垂直论坛 | 贴吧、NGA、豆瓣 | 圈层化明显 |

### 采集技术

\`\`\`python
import requests
from datetime import datetime, timedelta

def fetch_hot_topics(keywords, days=7):
    end = datetime.now()
    start = end - timedelta(days=days)
    results = []
    for kw in keywords:
        results.append({"keyword": kw, "volume": 0})
    return results
\`\`\`

## 自然语言处理

### 情感分析

- **词典法**：基于情感词典匹配，速度快但泛化能力弱
- **机器学习**：SVM、朴素贝叶斯
- **深度学习**：BERT 及其变体

\`\`\`python
from transformers import pipeline

sentiment = pipeline("sentiment-analysis", model="bert-base-chinese")
\`\`\`

### 主题聚类

\`\`\`python
from bertopic import BERTopic

topic_model = BERTopic(language="chinese")
topics, probs = topic_model.fit_transform(documents)
\`\`\`

## 预警机制

1. **声量突增**：单位时间内提及量超过历史均值 N 个标准差
2. **情绪骤变**：负面情绪占比短时间内急剧上升
3. **关键节点触达**：被认证大 V 或媒体账号转发
4. **跨平台扩散**：同一事件在多平台同时发酵

## 常用工具

| 环节 | 工具 | 说明 |
|------|------|------|
| 采集 | 八爪鱼、后羿采集器 | 低代码爬虫 |
| 存储 | MongoDB、Elasticsearch | 非结构化数据友好 |
| 分析 | Python (jieba + BERT) | 中文 NLP 首选 |
| 可视化 | ECharts、Grafana | 实时大屏展示 |

## 总结

舆情监测正在从"人工盯屏"走向"智能预警"。一个好的舆情系统应该做到：**数据全覆盖、分析有深度、预警够及时**。
`,
      tagSlugs: ['舆情', '数据分析', 'NLP', '人工智能'],
    },
    {
      slug: 'markdown-guide',
      title: 'Markdown 写作指南',
      excerpt: 'Hugo + Obsidian 的 Markdown 速查手册',
      content: `## 基础语法

\`\`\`markdown
# 标题
## 二级标题

**粗体** *斜体* ~~删除线~~

- 无序列表
- 项目二

1. 有序列表
2. 项目二

[链接](https://example.com)

\`行内代码\`

\`\`\`js
console.log("代码块")
\`\`\`
\`\`\`

## 进阶

- 表格
- 任务列表
- 引用
- 分割线
`,
      tagSlugs: ['教程'],
    },
  ];

  for (const p of posts) {
    const post = await prisma.post.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        content: p.content,
        published: true,
        publishedAt: new Date('2026-05-27'),
        authorId: admin.id,
        tags: {
          create: p.tagSlugs.map((slug) => ({
            tag: { connect: { id: tagBySlug[slug].id } },
          })),
        },
      },
    });
    console.log(`✅ Post: ${post.title} (${post.slug})`);
  }

  await prisma.work.upsert({
    where: { slug: 'portfolio-site' },
    update: {},
    create: {
      slug: 'portfolio-site',
      title: '个人作品集 + 博客',
      description: 'Next.js 16 + Prisma + PostgreSQL 全栈实现',
      content: `## 项目介绍

用 Next.js 15 (App Router) + Prisma + PostgreSQL 搭建的全栈个人作品集，支持文章发布、作品集管理、访问统计、全文搜索、RSS 订阅。`,
      techStack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Railway'],
      url: 'https://portfolio.example.com',
      published: true,
    },
  });
  console.log('✅ Work: portfolio-site');

  console.log('🌱 Seed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
