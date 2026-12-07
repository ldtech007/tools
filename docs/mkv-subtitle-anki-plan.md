# MKV 本地无损抽字幕 + 视频转 Anki 听力卡包 产品与技术方案

> 定位：通过「MKV 本地无损抽字幕」作为零门槛 SEO 流量入口，抽完字幕后提供「一键用此视频和字幕制作 Anki 听力卡包」入口，将自然流量无缝导入高付费意愿的现代网页版 `subs2srs`。

---

## 一、竞品调研与生态位空白

### 1. 视频 + 字幕转 Anki 卡片（核心变现产品）

| 现有方案 | 形态 | 优势 | 核心痛点（切入点） |
| :--- | :--- | :--- | :--- |
| **subs2srs** | 桌面老软件 | 功能最全、可调前后缓冲（Padding）和卡片字段 | 界面古老、配置门槛高、macOS 极不友好 |
| **[asbplayer](https://browsers.to/extensions/language-learning)** | 浏览器插件 | 看 Netflix/YouTube 时单句“挖矿”体验极佳 | 需安装并配置 AnkiConnect 插件，不适合整集批量生成卡包 |
| **[VideoAnki](https://www.videoanki.app/)** | 云端独立站 | 已验证付费意愿（€0.5–€2/视频或 €4/月） | 需注册并上传整部视频（断网失败、限 60 分钟），被吐槽“像开盲盒”，无法预览调整时间轴与模板 |
| **[AnkiDecks](https://anki-decks.com/flashcard-generator/video-to-flashcards/)** | 云端 AI 站 | 自动总结视频知识点做问答卡片 | 免费限 5 分钟 / 100MB，偏向课程总结而非原声逐句练听力 |

**结论**：市场缺少一个 **“免上传、免配置、可视化微调的现代网页版 subs2srs”**——打开网页拖入本地视频（甚至直接拖 MKV），勾选想背的句子、预览音频和画面、调好前后 Padding，直接在浏览器打包 `.apkg` 下载。

### 2. MKV 本地无损抽字幕（SEO 流量入口）

* 当前长尾词前排仍是多年的 Reddit / SuperUser 问答，在线工具主要有 [SubtitleTools](https://subtitletools.com/extract-subtitles-from-video)（基于 FFmpeg.wasm，靠批量处理收 Premium）和 [DragBin](https://www.dragbin.com/tools/extract-subtitles/)（纯 JS 流式解析 Matroska）。
* **差异化切入点**：秒开 10GB 电影不卡顿 + 导出后一键衔接双语合并 / Anki 制卡。
* **SEO 双线策略**：除了 `/extract-mkv-subtitles` 拉自然流量外，同步布局高转化意图落地页（如 `subs2srs alternative mac`、`video to anki`、`anime to anki deck`、`mkv to anki`）。

---

## 二、核心技术方案规划

核心工程挑战：**让浏览器处理 1GB–10GB 高清 MKV/MP4 不爆内存（OOM）且速度够快**。绝对不能把大文件直接塞进 FFmpeg.wasm 默认内存文件系统（MEMFS），超过 2GB 必崩。

### 模块 1：MKV 纯 JS 流式无损抽字幕引擎（零 FFmpeg、支持 10GB+）

在 Web Worker 中用纯 TypeScript 实现 EBML / Matroska 流式解析器：

1. **分块读取（`File.slice()`）**：每次仅从本地 `File` 句柄读取 2–4 MB 缓冲块，内存峰值控制在 50MB 以内。
2. **先读元信息（`Tracks` 节点）**：毫秒级列出所有内置字幕轨（语言、轨名、Default/Forced 标记、编码类型），支持 `S_TEXT/UTF8`（SRT）、`S_TEXT/ASS`（保留样式头输出 ASS/SSA）、`S_TEXT/WEBVTT`。
3. **跳过音视频块**：遍历 `Cluster` 时读取每个 `SimpleBlock` / `BlockGroup` 的 `TrackNumber`，非选中字幕轨直接按 EBML 声明长度跳指针（Seek），完全不读取占 99.9% 体积的音视频数据。
4. **真实世界必坑点处理**：
   * **zlib 压缩轨道**：`mkvmerge` 默认对文本字幕开启 `ContentCompression (zlib)`，需检查 `TrackEntry -> ContentEncodings` 并用浏览器原生 `DecompressionStream('deflate')` 解压。
   * **PGS 图形字幕**：`S_HDMV/PGS`（`.sup`）可直接用纯 JS 拼装 PG 头与块数据导出，无需为此加载 FFmpeg.wasm。
   * **兜底策略（V2）**：MP4 内置字幕（`mov_text`）或特殊格式可按需懒加载 `mp4box.js` / FFmpeg.wasm。

### 模块 2：大视频音频批量切片与截帧（两阶段降维）

避免对 2GB 原视频反复调用 500 次 FFmpeg 切片：

* **阶段 A — 一次性抽取轻量化总音轨**：使用单线程 FFmpeg.wasm 配合 `WORKERFS`（直接挂载 `File` 对象不拷贝入 WASM 堆），使用 `-vn -sn -dn` 将指定音轨一次性转码为 **64kbps 单声道 CBR MP3**（45 分钟约 20MB）。
  * *注：优先选 MP3 而非 Opus，以确保桌面端 Anki、AnkiDroid 及 iOS AnkiMobile 100% 兼容。*
* **阶段 B — 纯 JS 内存级高速批量切片**：不循环调用 500 次 `ffmpeg.exec()`（防开销与内存泄漏），而是直接用纯 JS 按 CBR MP3 帧头偏移（每帧约 26ms）根据 `[start - padding, end + padding]` 毫秒级切出几百个独立 `.mp3` 片段。
* **单句试听预览**：直接使用阶段 A 抽取的 ~20MB 内存 MP3 配合 `<audio>` / Web Audio API 播放，彻底绕过浏览器 `<video>` 无法播 MKV / AC3 / 多音轨的问题。
* **视频截帧（分级降级）**：
  * 优先检测原生 HTML5 `<video>` + `OffscreenCanvas` 硬件解码截帧（输出 480px 宽压缩 WebP/JPEG，控制单图 15–30KB，防止触发 AnkiWeb 250MB 同步上限）。
  * 遇到浏览器无法原生解码的 MKV 编码（如 Safari 播放 MKV 或 HEVC 10-bit）时，提前提示用户“当前编码暂不支持极速截帧，默认生成纯音频卡包”，并将 FFmpeg 兜底截帧作为可选开关（仅建议少量精选句使用）。

### 模块 3：可视化预览与筛选编辑器

打穿竞品“黑盒”痛点：

* **ASS 样式一键过滤**：针对动漫 ASS 字幕大量屏幕特效/招牌行，提供按 `Style`（如 `Default` / `Dialogue`）一键勾选过滤，直击核心付费群体痛点。
* **批量过滤与勾选**：支持一键过滤“短于 1 秒语气词/无台词片段”、关键词筛选、手动勾选导出。
* **双语轨对齐（含容错）**：支持同时导入双语 SRT/ASS 或勾选 MKV 两条内置字幕，提供全局时间偏移微调（`±0.1s`）及基于时间重叠度（IoU/中点落点）的容错合并。
* **可调参数与预设模板**：
  * 前后缓冲 Padding（默认 `±150ms`）。
  * MVP 内置 2–3 套打磨好的高颜值 Anki 模板（盲听练耳版、双语精读版、日语句子挖矿版），降低新手配置门槛。
  * 支持导出前单句点击试听确认时间轴无偏移。

### 模块 4：纯浏览器 `.apkg` 卡包生成引擎

* **推荐库**：`anki-apkg-export` v5（支持 Vite + 浏览器 WASM、TypeScript、`addMedia()`、自定义模板与 Cloze）或 `genanki-js`（底层均为 `sql.js` + `JSZip`）。
* **兼容性策略**：默认导出经典 `collection.anki2`（schema 11）格式，兼容桌面端 Anki、iOS AnkiMobile 及各版本 AnkiDroid。

---

## 三、技术栈、部署与落地路线

### 技术栈与零成本部署

* **前端框架**：Astro（SSG 静态导出，确保多语言 SEO 页面秒开、源码直出）+ React（交互编辑器岛屿）+ Tailwind CSS。
* **托管与静态资产**：前端部署在 Cloudflare Pages；`ffmpeg-core.wasm`、`sql-wasm.wasm` 托管于 Cloudflare R2（免出口流量费）或 jsDelivr CDN。
* **避开 COOP/COEP 限制**：全程使用单线程版 FFmpeg.wasm + 纯 JS 切片，无需开启 `SharedArrayBuffer` 对应的 COOP/COEP 响应头，避免拦截第三方统计、登录或支付脚本。

### MVP 落地节奏（务实减法版）

> 首版先砍掉 WebGPU Whisper、MP4box/复杂图形字幕兜底、以及复杂自由字段编辑器，聚焦核心闭环快速上线验证。

1. **第 1 周：MKV 纯 JS 流式抽字幕引擎 + SEO 入口上线**
   * 用 5–10 个真实 MKV 样本（含 zlib 压缩动漫 ASS、4K HEVC/AC3 电影、多音轨美剧）打通纯 JS 解析器。
   * 上线 `/extract-mkv-subtitles`（中英日三语 SEO 页），发 Reddit `r/PleX` / `r/mkvtoolnix` 测反馈。
2. **第 2–3 周：两阶段音频提取/切片 + 筛选预览 UI + `.apkg` 导出**
   * 实现 `WORKERFS` 抽 64k MP3 音轨 + 纯 JS 帧级批量切片 + `<audio>` 单句试听。
   * 完成 ASS 样式过滤、Padding 调节、原生 `<video>` 截帧降级逻辑、内置 3 套 Anki 模板及 `.apkg` 打包。
3. **第 4 周：打通转化链路与冷启动推广**
   * 上线 `/video-to-anki` 及高意图落地页（如 `subs2srs alternative mac`），打通“MKV 抽完字幕一键转 Anki”链路。
   * 在 `r/languagelearning`、`r/Anki`、`r/LearnJapanese` 及小红书发布对比实测帖冷启动。

### 变现设计

* **免费额度（透明前置提示）**：MKV 单文件抽字幕永久免费；Anki 制卡单次免费导出上限 **50 张卡**（导入时提前告知，避免选完再弹窗引起反感）。
* **一次性买断（Lifetime Pass，\$9–\$19）**：迎合 Anki 用户反感订阅的心态，解锁无限制整集制卡、整季批量处理、高清截帧。
* **V2 增值付费（点卡 / 订阅 / BYOK）**：后端 AI 卡片增强（生词提取、日文假名注音/词典释义、上下文双语翻译与语法解析自动填入卡片背面）。
