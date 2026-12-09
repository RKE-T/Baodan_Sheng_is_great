# Baodan_Sheng_is_great

一个无构建、无外部依赖的静态单页站点，用于展示关于盛宝丹的夸张赞美文字。站点以一张照片为视觉主体，页面文案为虚构的文学化描写与夸饰性表述，不属于事实陈述。

- 线上地址：<https://rke-t.github.io/Baodan_Sheng_is_great/>
- 技术形态：纯静态 HTML / CSS / 原生 JavaScript，无框架、无 CDN、无构建步骤
- 部署方式：GitHub Pages（分支 `main`，目录 `/`）

---

## 1. 概述

站点由单个 HTML 文档和三个静态资源文件构成，全部逻辑在客户端执行。页面包含四个视图（标签页），通过 URL 哈希切换，不产生页面跳转，也不需要服务端路由。

| 视图 | 路由 | 内容类型 |
|---|---|---|
| 审美总览 | `#overview` | 三条方法说明、横向条形图、五条可折叠细节、一条注释段落 |
| 一日时间线 | `#timeline` | 按时段过滤的事件列表，每条含三项数据 |
| 细节拆解 | `#cases/<id>` | 左侧索引导航 + 右侧详情，详情含三格指标与分段正文 |
| 赞美词库 | `#sources` | 可检索、可按类型筛选、分页的条目列表 |

站点的文字内容为夸饰性写作，页面中的数值、时段、指标与词条均为修辞手段，不具备测量或统计意义（见第 10 节）。

---

## 2. 目录结构

```
Baodan_Sheng_is_great/
├── index.html          文档结构、静态文案、元信息
├── README.md           本文档
├── .nojekyll           禁用 Jekyll 处理，确保静态文件原样发布
└── assets/
    ├── style.css       全部样式，含设计令牌与响应式断点
    ├── app.js          数据定义、DOM 渲染、路由、筛选与分页
    ├── portrait.webp   首屏背景图（宽 1600，WebP q80）
    ├── portrait.jpg    分享预览图与禁用脚本时的替代图（宽 1200）
    └── grain.png       纸纹贴图（220×220，8 位灰度，最大压暗约 8%）
```

所有引用均为相对路径，站点可部署在域名根目录或任意子路径下。

---

## 3. 技术栈与本地运行

无依赖、无包管理器、无编译产物。

- 直接打开：双击 `index.html`（`file://` 协议下功能完整）。
- 本地服务：`python3 -m http.server 8000`，访问 `http://localhost:8000`。
- 语法检查：`node --check assets/app.js`。

浏览器要求：支持 CSS 变量、Flexbox、Grid、`background-blend-mode`、`mask-image`、`clamp()`、`history.pushState`。对应 Chrome 79+ / Firefox 72+ / Safari 13.1+。不支持上述特性的浏览器会退化为无遮罩的图片与无混合模式的纸纹，内容仍可阅读。

---

## 4. 样式系统

### 4.1 设计令牌

集中定义在 `assets/style.css` 顶部 `:root`，全部组件通过变量取值，修改色板只需改这一处。

| 变量 | 值 | 用途 |
|---|---|---|
| `--ink` | `#2a2419` | 正文与标题文字 |
| `--olive` | `#5a6040` | 链接、次要交互元素 |
| `--olive-deep` | `#3f4630` | 选中态、强调文字 |
| `--deep` | `#2b2419` | 首屏背景与遮罩基准色 |
| `--muted` | `#645a45` | 辅助说明文字 |
| `--line` | `#cec0a1` | 分隔线、卡片描边 |
| `--paper` | `#e9ddc2` | 页面纸底 |
| `--card` | `#f3e9d1` | 卡片与面板底色 |
| `--gold` | `#b58a4e` | 强调线、图表峰值 |
| `--serif` / `--sans` / `--num` | 见文件 | 标题、正文、数字字体栈 |

色板取样自页面使用的照片（墙面色、暗部、高光），并与照片后期调色保持同一色温。

### 4.2 布局

- 主容器：`width: min(calc(100% - 112px), 1240px)`。
- 首屏：右侧定位的图片层（`.art`）占视口宽度 62%，通过 `mask-image` 线性渐变在左侧淡出；叠加一层同向渐变（`.hero:after`）压暗文字区，正文层 `z-index: 1` 保证可读性。
- 断点：`1700px`（宽屏图片比例）、`1000px`（文字列收窄、补充文字阴影）、`750px`（单列总览、案例导航横向滚动）、`540px`（图片改为顶部横幅、双列数据条）。

### 4.3 纸纹

`body` 与主要卡片使用 `background-color` + `background-image: url(grain.png)` + `background-blend-mode: multiply`。贴图基准为近白噪点，混合后仅轻微压暗，避免大面积纯色。顶栏、数据条、标签栏、页脚使用半透明暖色叠加，使纸纹在各区块连续。

---

## 5. 图像处理流程

源图为一张 1916×1125 的 PNG。为与页面纸色协调，对图片做去绿偏、提暗部、轻微降饱和与暖色叠加，命令如下（ImageMagick 7）：

```bash
magick src.png -resize 1600x \
  -channel G -evaluate multiply 0.96 +channel \
  -level 4%,98%,1.10 \
  -modulate 101,96,100 \
  -fill '#c9a87c' -colorize 5% \
  -quality 80 -define webp:method=6 assets/portrait.webp

magick src.png -resize 1200x \
  -channel G -evaluate multiply 0.96 +channel \
  -level 4%,98%,1.10 \
  -modulate 101,96,100 \
  -fill '#c9a87c' -colorize 5% \
  -quality 84 assets/portrait.jpg
```

纸纹生成：

```bash
magick -size 220x220 xc:'#ffffff' +noise Gaussian \
  -colorspace Gray -auto-level +level 92%,100% \
  -depth 8 -define png:compression-level=9 assets/grain.png
```

首屏使用 `background-size: cover` 与固定 `background-position`，未对源图做裁切；不同视口下的取景由这两个属性控制（见 `style.css` 中 `.art` 及其断点内的覆盖规则）。

---

## 6. 前端逻辑

`assets/app.js` 为单文件，顺序为：图标表 → 工具函数 → 数据 → 渲染 → 路由 → 事件绑定。

### 6.1 数据模型

| 常量 | 类型 | 说明 |
|---|---|---|
| `praise` | `Array<{date,type,topic,title,note}>` | 词库条目，按 `date` 降序排列 |
| `methods` | `Array<{name,icon,desc,caseId,caseLabel}>` | 总览区的三条方法，`caseId` 指向细节视图 |
| `tools` | `Array<[name,caption,desc,caseId]>` | 折叠详情五项 |
| `eras` | `Array<{year,period,title,text,figures,caseId}>` | 时间线事件，`period` 用于筛选 |
| `cases` | `Array<{id,cat,date,period,title,lead,stats,rows}>` | 细节详情，`stats` 为三组 `[值, 标签]` |

渲染方式为模板字符串拼接后写入 `innerHTML`，所有数据字段经 `esc()` 转义，避免 HTML 注入。

### 6.2 路由

`setView(route)` 解析 `哈希` 为 `view` 与可选 `caseId`，切换标签的 `aria-selected` / `tabindex` 与面板的 `hidden`。点击带 `data-jump` 的元素时调用 `history.pushState`，并监听 `hashchange` / `popstate` 以支持前进后退。标签栏支持 `ArrowLeft`、`ArrowRight`、`Home`、`End`。

### 6.3 筛选与分页

词库以 `scope`（全部 / 本月）与 `type`（下拉）两级过滤，再以空格分词做全文匹配（`NFKC` 归一化 + 小写）。每页 10 条，页码在结果变化时收敛到有效范围。

### 6.4 无障碍

- 跳转链接、`role="tablist"` / `role="tab"` / `role="tabpanel"` 与 `aria-controls`。
- 案例导航使用 `aria-pressed` 表示选中，切换后焦点保留在当前按钮。
- 首屏图片为装饰性背景，以 `role="img"` + `aria-label` 提供替代描述。
- 焦点可见样式统一为 3px 描边；`prefers-reduced-motion` 下关闭平滑滚动。

---

## 7. 部署

站点已在 GitHub Pages 上启用：源为 `main` 分支根目录。更新流程：

```bash
git add -A
git commit -m "..."
git push
```

推送后由 `pages-build-deployment` 工作流自动构建，通常 20–60 秒生效。页面为静态文件，无缓存指纹；修改 CSS / JS 后若浏览器仍加载旧文件，需要强制刷新。

`.nojekyll` 的作用是跳过 Jekyll 处理，避免以下划线开头的文件被忽略。

---

## 8. 内容维护

| 目的 | 操作位置 |
|---|---|
| 增删词库条目 | `app.js` 中 `praise` 数组，保持 `date` 为 `YYYY-MM-DD` |
| 修改方法 / 细节 / 时间线 / 案例 | 对应常量 `methods`、`tools`、`eras`、`cases` |
| 调整配色 | `style.css` 的 `:root` 变量 |
| 调整纸纹强度 | 重新生成 `grain.png`，`+level` 的下界越高越淡 |
| 更换首屏照片 | 按第 5 节命令重新导出 `portrait.webp` / `portrait.jpg`，保持同名 |

词库类型下拉的选项写在 `index.html` 的 `<select id="sourceFilter">` 中，新增类型需同步添加 `<option>`。

---

## 9. 已知限制

- 词库与案例内容全部内联在 `app.js`，条目数量增长后首屏脚本体积随之增加；当前规模（约 22 KB）无需拆分。
- 首屏背景图未提供 `srcset` 多分辨率，移动端加载的仍是 1600px 宽 WebP（约 30 KB），影响可忽略。
- 不支持禁用 JavaScript 时的完整浏览，`<noscript>` 仅提供静态说明与图片。
- 纸纹依赖 `background-blend-mode`，在不支持的浏览器上贴图会以原色显示，观感与设计意图不同。

---

## 10. 免责声明

1. **内容性质。** 本站全部文字为针对特定个人的夸张、虚构的赞美性写作，属于个人娱乐与技术演示，不是传记、评价或事实记录。页面中的数值（如各项百分比与亮度值）、时间点、指标名称、事件叙述与词条日期均为修辞与虚构，不具有任何测量、统计或证据意义。
2. **以本人为准。** 页面所呈现的印象仅为制作者的主观感受与文学化加工。任何关于盛宝丹本人的实际情况——性格、言谈、能力、经历——均应以本人及其真实交往为准。本页面不构成对她的任何评价依据，若页面描述与真实情况不符，以真实情况为准。
3. **未经授权与审阅。** 本站非本人制作，未经本人授权、审阅或背书，不代表其观点、立场或身份。本人对本页面的内容不承担责任。
4. **肖像与版权。** 页面使用的照片版权归本人所有，仅用于本非商业性个人页面。如本人要求停止使用或删除相关内容，维护者将在收到通知后立即移除相应图片与文字。
5. **使用限制。** 本站不得用于商业用途、对外宣传、人员评价、招聘筛选或任何形式的第三方背书。请勿依据本页面介绍、评价或转述真实的个人。
6. **技术免责。** 本项目按现状提供，不对内容的准确性、适用性或可用性作任何明示或默示担保。

---

## 11. 变更记录

| 日期 | 变更 |
|---|---|
| 2026-12-09 | 建立站点：单页结构、四个视图、哈希路由、词库检索与分页 |
| 2026-12-09 | 文案改写为文学化表述，删除细碎体貌描写，压缩篇幅；词库由 30 条减至 18 条，案例正文由三段减为两段 |
| 2026-12-09 | 全站改为暖纸色调，首屏照片去绿偏、提暗部，加入纸纹贴图 |
| 2026-12-09 | 增加本技术文档 |
