# Baodan_Sheng_is_great

线上地址：<https://rke-t.github.io/Baodan_Sheng_is_great/>

## 1. 概述

静态单页站点，用于展示关于盛宝丹的夸张赞美文案。页面以一个照片区块为视觉主体，下设四个视图（总览 / 时间线 / 细节 / 词库），通过 URL 哈希切换，无服务端依赖。

**本项目是一个玩具。** 站点全部代码与文案由 goose（Agent）调用 DeepSeek 生成，整个过程 API 费用约人民币 0.06 元。它没有产品目标、没有用户、没有维护承诺，不应被当作作品、产品、评价工具或任何形式的正式材料。除技术演示与个人娱乐外，不具备其他用途。

- 技术形态：纯静态 HTML / CSS / 原生 JavaScript，无框架、无 CDN、无构建步骤
- 部署：GitHub Pages（分支 `main`，目录 `/`）
- 内容性质：虚构的夸饰性文字与虚构数值，非事实陈述（见第 3 节）

## 2. 技术说明

### 目录

```
Baodan_Sheng_is_great/
├── index.html          文档结构、静态文案、元信息
├── README.md           本文档
├── .nojekyll           禁用 Jekyll 处理，保证静态文件原样发布
└── assets/
    ├── style.css       样式、设计令牌、响应式断点
    ├── app.js          数据定义、渲染、路由、筛选与分页
    ├── portrait.webp   首屏背景图（宽 1600，WebP q80）
    ├── portrait.jpg    分享预览图与禁用脚本时的替代图（宽 1200）
    └── grain.png       纸纹贴图（220×220，最大压暗约 8%）
```

所有引用为相对路径，可部署在域名根目录或任意子路径。

### 运行

无依赖、无构建。直接打开 `index.html` 即可；或 `python3 -m http.server 8000`。语法检查：`node --check assets/app.js`。浏览器需支持 CSS 变量、Grid、`background-blend-mode`、`mask-image`、`clamp()`、`history.pushState`（Chrome 79+ / Firefox 72+ / Safari 13.1+）。

### 实现要点

- **路由**：`setView(route)` 解析 `#view/caseId`，切换标签的 `aria-selected` 与面板 `hidden`；点击带 `data-jump` 的元素时 `history.pushState`，监听 `hashchange` / `popstate` 支持前进后退；标签栏支持方向键与 Home / End。
- **数据**：`app.js` 内定义 `praise`（词库条目）、`methods`、`tools`、`eras`、`cases` 五个常量，模板字符串渲染，字段经 `esc()` 转义。
- **词库**：`scope`（全部 / 本月）与 `type`（下拉）两级过滤，空格分词做 `NFKC` 归一化匹配，每页 10 条。
- **样式**：设计令牌集中在 `style.css` 的 `:root`；断点 1700 / 1000 / 750 / 540；首屏图片用 `mask-image` 左侧淡出，再叠一层同向渐变压暗文字区。
- **图像**：源图 1916×1125，导出前做去绿偏、提暗部与暖色叠加：

  ```bash
  magick src.png -resize 1600x -channel G -evaluate multiply 0.96 +channel \
    -level 4%,98%,1.10 -modulate 101,96,100 \
    -fill '#c9a87c' -colorize 5% \
    -quality 80 -define webp:method=6 assets/portrait.webp
  ```

- **维护**：改文案改 `app.js` 对应常量；改色改 `style.css` 的变量；新增词库类型需同步 `index.html` 中 `#sourceFilter` 的 `<option>`。

### 部署

```bash
git add -A && git commit -m "..." && git push
```

推送后由 `pages-build-deployment` 自动构建，20–60 秒生效。静态文件无缓存指纹，改动 CSS / JS 后需强制刷新。

### 已知限制

词库与案例内联在 `app.js`（约 22 KB），条目增多会增大首屏脚本；首屏图无 `srcset`；禁用 JavaScript 时仅显示 `<noscript>` 静态说明；不支持 `background-blend-mode` 的浏览器会以原色显示纸纹贴图。

## 3. 免责声明

**（一）内容为虚构。** 本站全部文字是针对特定个人的夸张、虚构的赞美性写作，属于个人娱乐与技术演示，不是传记、评价或事实记录。页面中的百分比、亮度值、时间点、指标名称与事件叙述均为修辞与虚构，不具测量、统计或证据意义，不可引用。

**（二）以本人为准。** 页面呈现的印象仅为制作者的主观感受与文学化加工。关于盛宝丹本人的性格、言谈、能力与经历，均应以本人及真实交往为准；本页面不构成对她的任何评价依据，若描述与真实情况不符，以真实情况为准。

**（三）未经授权与审阅。** 本站非本人制作，未经本人授权、审阅或背书，不代表其观点、立场或身份，本人对页面内容不承担责任。页面照片版权归本人所有，仅用于本非商业性个人页面；如本人要求停止使用或删除，维护者将在收到通知后立即移除相应图片与文字。

**（四）使用限制。** 本站不得用于商业用途、对外宣传、人员评价、招聘筛选或第三方背书；请勿依据本页面介绍、评价或转述真实的个人。本项目按现状提供，不对内容的准确性、适用性或可用性作任何明示或默示担保。
