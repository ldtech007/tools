# tools.ldtiger.com Roadmap & Backlog

> 定位：100% 浏览器本地运行、文件永不上传、中英双语（`en` 默认 + `zh`）、Astro 静态站 + Cloudflare Pages。
> 新增工具统一在 `src/data/tools.ts` 注册，即可自动同步首页卡片、分类筛选、`⌘K` 搜索、多列页脚、相关工具推荐与 `/llms.txt`。

---

## 已完成（Live）

- [x] 字幕格式转换 `/subtitle-converter/`（SRT / VTT / ASS 互转、时间轴偏移、FPS 换算、SDH 清理、批量 ZIP）
- [x] 字幕拆分与合并 `/subtitle-split-merge/`
- [x] 双语字幕合并 `/subtitle-bilingual-merge/`
- [x] Unix 时间戳转换 `/timestamp-converter/`（自动识别 10/13/16/19 位与 ISO 日期、多时区对照、代码速查、JSON-LD）
- [x] 可扩展基础架构：`src/data/tools.ts` 单一数据源、首页搜索与分类 Tab、`⌘K` 全局搜索弹窗、多列 SEO 页脚
- [x] GEO 基础配置：`src/pages/llms.txt.ts` 自动生成 `/llms.txt`、`public/robots.txt` 放行 AI 搜索爬虫

---

## 待办任务

### Phase 0：存量页面升级与 Programmatic SEO
- [ ] **给 3 个字幕工具页补齐 SEO/GEO 规范**：
  - 将字幕相关文案从 `src/i18n/index.ts` 逐步拆出到 `src/i18n/tools/`
  - 补全 `BreadcrumbList`、`SoftwareApplication`、`FAQPage` JSON-LD、格式对比表（GEO 锚点）和底部 Related Tools
- [ ] **一核多页长尾落地页（Programmatic SEO）**：
  - 字幕长尾：`/srt-to-vtt/`、`/vtt-to-srt/`、`/ass-to-srt/`、`/srt-to-txt/`
  - 时间戳长尾：`/unix-timestamp-to-date/`、`/milliseconds-to-date/`
- [ ] **字幕转纯文本** `/subtitle-to-text/`（一键去时间轴，方便阅读或喂给 AI 总结）

### Phase 1：PDF 本地处理套件（高搜量 + 强隐私痛点）
> 技术方案：`pdf-lib` + `pdf.js` 仅在用户选文件时动态 `import()` 懒加载，不阻塞首屏。复用「多文件编排」模板。

- [ ] **PDF 本地合并** `/pdf-merge/`（多文件拖拽排序、可选加页码）
- [ ] **PDF 分割提取** `/pdf-split/`（按页码范围提取、单页拆分打包 ZIP）
- [ ] **图片合并为 PDF** `/image-to-pdf/`（支持 JPG/PNG/WebP、A4/Letter 排版；拆出 `/jpg-to-pdf/`、`/png-to-pdf/`）
- [ ] **PDF 页面调整** `/pdf-organize/`（缩略图预览、删除页、旋转页、重排；拆出 `/delete-pdf-pages/`、`/rotate-pdf/`）
- [ ] **PDF 添加页码** `/pdf-page-numbers/`

### Phase 2：图片 & GIF 本地处理套件
> 技术方案：原生 Canvas API + 按需懒加载 `heic2any` / `@jsquash` / GIF 处理库。复用「单/批量转换」模板。

- [ ] **图片格式批量转换** `/image-converter/`（WebP / HEIC / AVIF / PNG / JPG / ICO；拆出 `/webp-to-png/`、`/heic-to-jpg/`、`/png-to-ico/`）
- [ ] **图片压缩** `/image-compress/`（本地质量调节 + 体积对比预览）
- [ ] **图片 EXIF 查看与一键清除** `/exif-viewer/`（拆出 `/remove-exif/`）
- [ ] **图片加防盗水印** `/image-watermark/`（身份证/证件平铺文字水印）
- [ ] **GIF 裁剪 / 缩放 / 分帧** `/gif-crop/`
- [ ] **透明底电子签名生成** `/signature-pad/`（手写板导出透明 PNG / SVG）

### Phase 3：低竞争黑马 & 高停留效率/开发工具
- [ ] **可打印格子纸 / 点阵纸 PDF 生成器** `/grid-paper-pdf/`（`/dot-grid-pdf/`）
- [ ] **网页提词器** `/teleprompter/`（全屏平滑滚动、镜像模式、调速）
- [ ] **本地大文件 Hash 校验** `/file-hash/`（Web Crypto API 本地算 SHA-256 / SHA-1 / MD5）
- [ ] **Crontab 表达式解析与未来执行时间** `/crontab-explainer/`
- [ ] **cURL 转代码工具** `/curl-to-code/`（Fetch / Python Requests / Go / Axios）
- [ ] **本地音频剪辑** `/audio-cutter/`（Web Audio API 波形裁剪）
- [ ] **文本对比归并** `/text-diff/`

---

## 每个新工具上线前检查清单（SEO + GEO）

1. 在 `src/data/tools.ts` 注册元数据（`status: 'live'`），自动接入首页、搜索、页脚与 `/llms.txt`
2. 多语言文案独立放在 `src/i18n/tools/<slug>.ts`，同时提供 `/` 与 `/zh/` 两个路由
3. 页面包含：面包屑导航、独立 `<h1>`、本地零上传信任标识、Answer-First 事实摘要/速查表、FAQ
4. 注入合法的 `SoftwareApplication` + `BreadcrumbList` + `FAQPage` JSON-LD
5. 补齐 `tests/<slug>.test.ts` 核心逻辑单测，跑通 `npm test` 与 `npm run build`
