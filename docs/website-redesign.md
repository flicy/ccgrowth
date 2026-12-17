# 官网重构 / Website redesign

## 设计方向 / Direction

首页以真实作品为主：纸白底、黑色正文、砖红强调、大字号宋体标题，以及真实产品界面的叠放构图。顺序为个人定位、精选作品、简短履历、合作方向、社区、联系方式。手机端采用单列，避免把桌面布局缩小后直接塞进屏幕。

The homepage prioritizes real work: warm paper, dark text, terracotta accents, large serif headings and layered product screenshots. It moves from introduction to selected work, a short biography, collaboration, communities and contact. Mobile uses a dedicated single-column layout.

## 参考边界 / Reference scope

参考用户提供的黄白《15分钟教程｜个人网站从设计到发布》公开笔记，采用“定设计 → 开发并反复测试 → 发布”的流程。公开文字已读；视频受到登录限制，未完整观看，也不把本次设计描述为视频作品的复刻。

The public note supplied by the user, Huang Bai’s “Personal website from design to launch,” informed the design → develop and iterate → publish workflow. Its public text was read; login restrictions prevented full video viewing. This design is not presented as a reproduction of the video’s example.

参考 / Reference: https://xhslink.com/o/7JuLPdyl2Ye

## 保留能力 / Preserved behavior

保留中英文、25 项作品的独立地址、分类搜索、项目状态、社交外链、邮箱复制、公众号二维码与产品体验群页面。履历不再显示逐段任职时间。构建沿用 GitHub Actions 与 GitHub Pages，继续免费地址，不购买域名。

Retains Chinese and English, independent URLs for 25 projects, category/search controls, project status, social links, email copying, the WeChat QR dialog and beta-group landing page. The homepage biography has no employment timeline. GitHub Actions and GitHub Pages remain the publishing path; no domain purchase is needed.

## 维护入口 / Maintenance

首页结构与双语文案：`site/src/homepage.js`；新增视觉样式：`site/src/redesign.css`；作品档案：`site/src/content.js` 与 `site/src/portfolio-view.js`。业务详细资料沿用已有维护版本的 `site/src/home-content.js`。`site/public/join/` 保留远端最新版。

Homepage structure and copy: `site/src/homepage.js`; visual styling: `site/src/redesign.css`; project dossiers: `site/src/content.js` and `site/src/portfolio-view.js`. Detailed collaboration content uses the maintained `site/src/home-content.js`. The latest remote `site/public/join/` is preserved.

## 验证 / Validation

运行 `npm test`、`npm run build:github`；检查图片源文件完整性，并在浏览器验证桌面与手机布局、语言切换、作品搜索、详情页、社交地址、二维码打开与 Escape 关闭、邮箱复制。线上发布以 Actions 成功和真实线上页面为准。

Run `npm test` and `npm run build:github`; check image-source completeness and inspect desktop/mobile layouts, language switching, project search, detail pages, social destinations, QR open/Escape behavior and email copying in the browser. Publication is confirmed separately by a successful Actions run and the live page.
