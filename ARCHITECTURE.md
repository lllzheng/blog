# 网站结构

```mermaid
flowchart LR
  A[双语配置和原始内容] --> B[Next.js 静态生成]
  C[图片与附件] --> D[out]
  B --> D
  D --> E[GitHub Pages /blog/]
```

| 位置 | 职责 |
|---|---|
| src/app/layout.tsx | 页面元数据、导航、语言、主题和页脚 |
| src/app/page.tsx 与 components/home | 读取个人资料、近期论文与文章 |
| src/app/[slug] 与 components/publications | 生成论文和教学页面，分别使用论文组件及 CardPage |
| src/app/posts 与 src/lib/posts.ts | 读取文章索引，生成搜索列表和各篇正文 |
| src/app/experience 与 src/lib/experience.ts | 同步切换工作、教育、日期、报告、技能和爱好的语言 |
| src/app/cv/page.tsx 与 CvView.tsx | 根据公开 PDF 计算缓存版本，提供 PDF 与网页版切换 |
| src/app/cv/PdfViewer.tsx | 浏览器按页面宽度显示 PDF，使用本站打包的 React-PDF 与 PDF.js，支持文字选择、链接和缩放 |
| src/app/cv/Resume.tsx | 通过论文、教学、个人资料和经历生成中英文网页版简历 |
| src/lib/config.ts、content.ts、bibtexParser.ts | 解析配置、文字和论文 |
| src/lib/i18n、stores 和 components/ui | 管理界面语言和明暗主题 |
| next.config.ts 与 src/lib/asset.ts | 路由和资源统一使用 /blog/，避免访问原站根目录 |
| .github/workflows/pages.yml | 从 main 构建并发布独立站点 |

静态站点不依赖数据库。路由由 Next.js 自动加目录，普通附件链接由 asset 函数添加目录。文章保留原文语言，双语配置分别维护。正式引用的 author 字段与旧站显示的 displayauthors 字段分开保存。
