# Li Zheng · 郑立

[访问个人博客](https://lllzheng.github.io/blog/) · [原站](https://lllzheng.github.io/) · [原仓库](https://github.com/lllzheng/lllzheng.github.io)

以 [PRISM](https://github.com/xyjoey/PRISM/tree/f2748db9821e98ed487eee5104ce4cc282aa8c1e) 为基础搭建的个人主页。中英文介绍、论文、研究笔记和个人经历来自[原仓库的迁移版本](https://github.com/lllzheng/lllzheng.github.io/tree/df158d623f12aa8223abda97228f6ebf2f8dc0c4)。两站独立维护。

## 日常更新

| 内容 | 编辑位置 |
| --- | --- |
| 简介和导航 | `content/` 与 `content_zh/` 中的 config.toml、about.toml、bio.md |
| 论文 | `content/publications.bib` 与 `public/papers/` |
| 文章 | 在 `content/posts.json` 增加记录，在 `content/posts/` 添加同名 Markdown，附件放在 `public/posts/<slug>/` |
| 经历 | `content/experience.json` |

在 Markdown 中使用 `/posts/<slug>/文件名` 引用站内附件。构建时会加上站点目录。文章列表采用索引顺序，未注明日期的历史文章保留空日期。

## 本地运行和测试

使用 Node.js 22。在项目根目录运行以下命令，开启开发服务后访问 [本地首页](http://localhost:3000/blog/)。

```sh
npm ci
npm run dev
```

检查代码并生成静态站点。

```sh
npm run lint
npm run build
```

## 架构与部署

Next.js 读取 TOML、Markdown、JSON 和 BibTeX，生成静态页面。React 提供搜索、分类、引用和语言切换，Tailwind CSS 管理样式。详见 [架构说明](ARCHITECTURE.md)。

仓库 Pages 来源为 GitHub Actions。向 main 推送后，工作流自动构建并将 out 目录发布到 /blog/。可在 [Actions](https://github.com/lllzheng/blog/actions) 查看发布结果或手动启动。

```sh
git push origin main
```

## 迁移记录

已迁移 25 篇公开文章、8 篇论文、个人简介、联系方式、教育与工作经历、报告、技能和爱好。未收录原模板的示例项目、示例幻灯片和未发布草稿。原站的分类已合并到博客筛选。论文展示沿用旧站署名，引用按原论文整理，未在旧站直接发布的手稿链接到公开原仓库。

待补资料包括 15 篇文章的 71 处原始缺图和仅有标题的《更多应用》。没有补写缺失正文或日期。

## 搜索记录

查阅 [skills.sh](https://skills.sh/) 与 [GitHub Pages 官方工作流](https://github.com/actions/starter-workflows/tree/main/pages) 后，采用 PRISM 自带的静态导出方式和 GitHub 官方部署动作，未引入其他发布工具。

## 许可

PRISM 模板使用 [MIT 许可](LICENSE)。本站内容沿用原站 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)，引用及第三方资料的版权归原作者或出版方。
