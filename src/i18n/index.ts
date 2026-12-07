export type Locale = 'en' | 'zh';

export const DEFAULT_LOCALE: Locale = 'en';
export const SUPPORTED_LOCALES: Locale[] = ['en', 'zh'];

/**
 * Normalize a route path (always leading and trailing slash, e.g. '/' or '/subtitle-converter/')
 * and return the path for the requested locale.
 */
export function getLocalizedPath(basePath: string, locale: Locale): string {
  const normalized = basePath === '/' ? '/' : `/${basePath.replace(/^\/|\/$/g, '')}/`;
  if (locale === 'zh') {
    return normalized === '/' ? '/zh/' : `/zh${normalized}`;
  }
  return normalized;
}

export interface SiteCopy {
  htmlLang: string;
  ogLocale: string;
  nav: {
    subtitleConverter: string;
    splitMerge: string;
    bilingualMerge: string;
    switchLangLabel: string;
    switchLangAria: string;
  };
  footer: string;
  subscribe: {
    defaultHeading: string;
    defaultPitch: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitButton: string;
    alreadySubscribed: string;
    invalidEmail: string;
    notOpenYet: string;
    success: string;
    error: string;
  };
  home: {
    title: string;
    description: string;
    pill: string;
    h1: string;
    dek: string;
    subtitleCard: {
      title: string;
      description: string;
      cta: string;
    };
    splitMergeCard: {
      title: string;
      description: string;
      cta: string;
    };
    bilingualCard: {
      title: string;
      description: string;
      cta: string;
    };
  };
  converter: {
    title: string;
    description: string;
    pill: string;
    h1: string;
    dek: string;
    dropAria: string;
    dropTitle: string;
    dropSubtitle: string;
    pasteLabel: string;
    pastePlaceholder: string;
    sampleBtn: string;
    clearBtn: string;
    statusInitial: string;
    outputFormatLabel: string;
    fpsLabel: string;
    fpsNone: string;
    stripSdhLabel: string;
    shiftSecondsLabel: string;
    shiftMsLabel: string;
    quickShiftLabel: string;
    shiftHint: string;
    previewLabel: string;
    previewPlaceholder: string;
    downloadBtn: string;
    copyBtn: string;
    copiedBtn: string;
    resetShiftBtn: string;
    privacyNote: string;
    afterDownloadHeading: string;
    afterDownloadPitch: string;
    steps: { title: string; body: string }[];
    formatsHeading: string;
    formats: { name: string; body: string }[];
    callout: {
      heading: string;
      beforeLink: string;
      linkText: string;
      afterLink: string;
    };
    faqHeading: string;
    faq: {
      question: string;
      answer: string;
      linkText?: string;
      afterLink?: string;
    }[];
    runtime: {
      noFile: string;
      detectedFormat: string; // placeholders: {format}, {count}
      batchSummary: string; // placeholders: {files}, {count}
      batchFilesCount: string; // placeholder: {files}
      batchItemCues: string; // placeholder: {count}
      batchEditingLabel: string; // placeholder: {name}
      batchPreviewLabel: string; // placeholder: {name}
      editedBadge: string;
      revertBtn: string;
      batchSkippedFile: string; // placeholder: {name}
      downloadZipBtn: string; // placeholder: {files}
      removeBtn: string;
      sdhRemoved: string; // placeholder: {count}
      unreadable: string;
      cueCount: string; // placeholders: {count}, {format}
      clamped: string; // placeholder: {count}
      headsUp: string;
      sampleText: string;
      sampleBaseName: string;
      defaultBaseName: string;
    };
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    nav: {
      subtitleConverter: 'Converter',
      splitMerge: 'Split & Merge',
      bilingualMerge: 'Bilingual',
      switchLangLabel: '中文',
      switchLangAria: 'Switch to Chinese',
    },
    footer: 'tools.ldtiger.com — small free tools that run in your browser. Your files stay on your device.',
    subscribe: {
      defaultHeading: 'New tools, first in your inbox',
      defaultPitch:
        'We add new browser tools regularly. Join the list and we will email you when a new one lands, plus an occasional subtitle tip.',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      submitButton: 'Notify me',
      alreadySubscribed: 'You are on the list — thanks!',
      invalidEmail: 'That email address does not look right — check it and try again.',
      notOpenYet: 'Signups are not open yet — check back soon.',
      success: 'You are in — watch your inbox for the next new tool.',
      error: 'Something went wrong sending that — please try again.',
    },
    home: {
      title: 'Free Online Tools That Run in Your Browser — ldtiger Tools',
      description:
        'Small, free online tools that run entirely in your browser — no uploads, no sign-up, no installs. Convert subtitles (SRT/VTT/ASS), convert Unix timestamps, and more.',
      pill: 'Free · No sign-up · Nothing uploaded',
      h1: 'Small tools, done in your browser',
      dek: 'Every tool here runs on this page with JavaScript. Your files are never uploaded to a server, so they are safe for private and unreleased work — and there is nothing to install.',
      subtitleCard: {
        title: 'Subtitle Converter',
        description:
          'Convert SRT, VTT and ASS subtitle files, shift the timing when captions drift, preview the result and download it — all in your browser.',
        cta: 'Open the converter →',
      },
      splitMergeCard: {
        title: 'Subtitle Split & Merge',
        description:
          'Split a subtitle file at a timestamp or into parts of N cues, or merge several SRT, VTT and ASS files into one — sorted by time, with nothing dropped.',
        cta: 'Open the tool →',
      },
      bilingualCard: {
        title: 'Bilingual Subtitle Merger',
        description:
          'Pair two subtitle files — say Chinese and English — cue by cue, and get one file with both lines together, for K-drama nights and language learning.',
        cta: 'Open the tool →',
      },
    },
    converter: {
      title: 'Free Subtitle Converter: SRT, VTT and ASS — ldtiger Tools',
      description:
        'Convert SRT, VTT and ASS subtitles free in your browser. Shift the timing, preview the result and download. Your file never leaves your device. No sign-up.',
      pill: 'Free tool · Runs in your browser',
      h1: 'Subtitle Converter',
      dek: 'Convert SRT, VTT and ASS subtitle files, shift the timing if the captions drift, and download the result. Everything happens on this page — your file is never uploaded to a server.',
      dropAria: 'Drop a subtitle file here, or click to choose one',
      dropTitle: 'Drop one or more .srt, .vtt or .ass files here',
      dropSubtitle: 'drop multiple files for batch conversion (.zip), or paste text below',
      pasteLabel: '…or paste subtitle text',
      pastePlaceholder: '1\n00:00:01,000 --> 00:00:03,500\nHello, world.',
      sampleBtn: 'Load a sample',
      clearBtn: 'Clear',
      statusInitial: 'No file yet.',
      outputFormatLabel: 'Convert to',
      fpsLabel: 'Frame rate (FPS) fix',
      fpsNone: 'No change',
      stripSdhLabel: 'Remove SDH / sound effects (e.g. [music], (laughs), ♪)',
      shiftSecondsLabel: 'Shift timing (seconds)',
      shiftMsLabel: 'Shift timing (milliseconds)',
      quickShiftLabel: 'Quick shift',
      shiftHint:
        'Positive numbers make captions appear later, negative numbers earlier. Use it when every line is out of sync by the same amount.',
      previewLabel: 'Preview',
      previewPlaceholder: 'The converted subtitles will appear here.',
      downloadBtn: 'Download converted file',
      copyBtn: 'Copy result',
      copiedBtn: 'Copied!',
      resetShiftBtn: 'Reset',
      privacyNote:
        'Private by design: conversion runs in your browser with JavaScript. Nothing is uploaded, stored or tracked — close the tab and the file is gone.',
      afterDownloadHeading: 'Got what you needed?',
      afterDownloadPitch:
        'Join the list and we will email you when new tools land, plus an occasional subtitle tip.',
      steps: [
        {
          title: 'Add your subtitle file',
          body: 'Drop an .srt, .vtt, .ass or .ssa file onto the box, pick it from your device, or paste the text in. The format is detected from the file itself, so a misnamed extension is fine.',
        },
        {
          title: 'Pick the output format and fix the timing',
          body: 'Choose SRT, VTT or ASS. If every caption shows up a little early or late, enter that offset once — in seconds or milliseconds — and it is applied to every cue. The preview updates as you type.',
        },
        {
          title: 'Check the preview, then download',
          body: 'Skipped or broken cues are listed above the preview, so a damaged file does not silently lose lines. Download keeps your original file name with the new extension.',
        },
      ],
      formatsHeading: 'Which format do you need?',
      formats: [
        {
          name: 'SRT',
          body: ' is the plain, universal one. Video editors, TVs and most players read it, and YouTube accepts it. Pick SRT when you just need the words and the timings, with no styling.',
        },
        {
          name: 'WebVTT',
          body: " is SRT's web cousin — same idea, but made for browsers and HTML5 players, with a dot in the timestamps instead of a comma. Pick VTT for websites and online courses.",
        },
        {
          name: 'ASS / SSA',
          body: ' is the format fansub groups use because it can carry fonts, colours and on-screen placement. Converting ASS to SRT or VTT keeps the words and timings but drops that styling — there is nowhere for it to go in the simpler formats. This tool writes one clean default style when you convert into ASS.',
        },
      ],
      callout: {
        heading: 'Need live subtitles while you watch?',
        beforeLink:
          'This tool fixes files you already have. If you want subtitles generated and translated live, over the video you are watching right now, have a look at ',
        linkText: 'SubLive',
        afterLink: '.',
      },
      faqHeading: 'FAQ',
      faq: [
        {
          question: 'Is this converter really free?',
          answer:
            'Yes. It runs entirely in your browser, so there is no server cost to pass on — no sign-up, no file limit, no watermark.',
        },
        {
          question: 'Is my subtitle file uploaded anywhere?',
          answer:
            'No. The file is read by JavaScript on this page and never leaves your device. That also makes it safe for unreleased episodes and private recordings.',
        },
        {
          question: 'My captions are all a few seconds late. Can this fix that?',
          answer:
            'Yes — that is what the timing shift is for. If the whole file is off by the same amount, enter the difference once (for example +2.5 seconds if captions appear 2.5 seconds too early) and every cue moves together. If the drift grows over time instead, that is a frame-rate mismatch, which a fixed shift cannot fix.',
        },
        {
          question: 'What happens to ASS styles and fonts?',
          answer:
            'SRT and VTT cannot hold ASS styling, so converting out of ASS keeps the text and timings and drops fonts, colours and positioning. Converting into ASS wraps your text in a single default style, which you can then restyle in an editor like Aegisub.',
        },
        {
          question: 'Can it translate subtitles or make them from a video?',
          answer:
            'Not this tool — it converts and re-times files that already exist. For subtitles generated and translated live while a video plays, see ',
          linkText: 'SubLive',
          afterLink: '.',
        },
      ],
      runtime: {
        noFile: 'No file yet.',
        detectedFormat: 'Detected format: {format} · {count} cues',
        batchSummary: 'Batch mode: {files} files · {count} total cues',
        batchFilesCount: '{files} files selected',
        batchItemCues: '{count} cues',
        batchEditingLabel: 'Editing: {name} (auto-saved)',
        batchPreviewLabel: 'Preview: {name}',
        editedBadge: 'Edited',
        revertBtn: 'Revert',
        batchSkippedFile: '{name}: could not be read as a subtitle file (skipped).',
        downloadZipBtn: 'Download all {files} files (.zip)',
        removeBtn: 'Remove',
        sdhRemoved: '{count} SDH cue(s) removed.',
        unreadable: 'Could not read that as a subtitle file.',
        cueCount: '{count} cues → {format}',
        clamped: '{count} cue(s) would have started before 0 and were clamped to 00:00:00.',
        headsUp: 'Heads up:\n• ',
        sampleText: `1
00:00:01,000 --> 00:00:03,500
Hello, and welcome back.

2
00:00:04,000 --> 00:00:06,800
In this episode, we finally
leave the city behind.

3
00:00:07,200 --> 00:00:09,900
Try shifting the timing by +1 second
and converting to VTT or ASS.
`,
        sampleBaseName: 'sample',
        defaultBaseName: 'subtitles',
      },
    },
  },
  zh: {
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    nav: {
      subtitleConverter: '格式转换',
      splitMerge: '拆分与合并',
      bilingualMerge: '双语合并',
      switchLangLabel: 'EN',
      switchLangAria: 'Switch to English',
    },
    footer: 'tools.ldtiger.com — 免费、轻巧的浏览器在线工具。所有文件仅在本地处理，绝不上传。',
    subscribe: {
      defaultHeading: '新工具上线，第一时间通知你',
      defaultPitch:
        '我们会陆续上线更多实用的浏览器小工具。留下邮箱，有新工具或字幕实用技巧时发邮件告诉你。',
      emailLabel: '邮箱地址',
      emailPlaceholder: 'you@example.com',
      submitButton: '订阅通知',
      alreadySubscribed: '你已经订阅过了，感谢支持！',
      invalidEmail: '邮箱格式好像不太对，请检查后再试。',
      notOpenYet: '订阅功能暂未开放，请稍后再来看看。',
      success: '订阅成功！有新工具上线时会第一时间发邮件通知你。',
      error: '提交失败，请稍后重试。',
    },
    home: {
      title: '免费好用的浏览器在线工具 — ldtiger 工具箱',
      description:
        '免费、轻巧的在线小工具，全程在浏览器本地运行——无需上传文件、免注册、免安装。支持 SRT/VTT/ASS 字幕转换与合并、Unix 时间戳转换等常用工具。',
      pill: '免费 · 免登录 · 文件不上传',
      h1: '打开浏览器就能用的小工具',
      dek: '这里的所有工具都在你的浏览器本地运行，文件绝不会上传到服务器。无论是未公开的视频素材还是私人文件，都能放心处理，而且打开即用，无需安装任何软件。',
      subtitleCard: {
        title: '字幕格式转换器',
        description:
          '在浏览器里直接转换 SRT、VTT、ASS 字幕格式，支持整体平移时间轴、实时预览并一键下载。',
        cta: '立即使用 →',
      },
      splitMergeCard: {
        title: '字幕拆分与合并',
        description:
          '按时间点或条数拆分字幕文件，或将多个 SRT、VTT、ASS 文件按时间顺序合并为一个，不丢行。',
        cta: '立即使用 →',
      },
      bilingualCard: {
        title: '双语字幕合并',
        description:
          '将两份不同语言（如中英）的字幕逐条对齐合并为一份双语字幕文件，适合追剧与外语学习。',
        cta: '立即使用 →',
      },
    },
    converter: {
      title: '免费字幕格式转换器：SRT / VTT / ASS 在线互转 — ldtiger 工具箱',
      description:
        '免费在线转换 SRT、VTT、ASS 字幕文件，支持整体平移时间轴、实时预览和一键下载。纯浏览器本地处理，文件不上传、免注册。',
      pill: '免费工具 · 浏览器本地运行',
      h1: '字幕格式转换器',
      dek: '支持 SRT、VTT、ASS 字幕互转，遇到字幕和画面不同步时还能一键平移时间轴，调好直接下载。全程本地处理，文件不会离开你的设备。',
      dropAria: '将字幕文件拖到这里，或点击选择文件',
      dropTitle: '将一个或多个 .srt、.vtt 或 .ass 字幕文件拖到这里',
      dropSubtitle: '支持一次拖入多个文件批量转换打包（.zip），也可以直接在下方粘贴文本',
      pasteLabel: '或者直接粘贴字幕文本',
      pastePlaceholder: '1\n00:00:01,000 --> 00:00:03,500\n你好，世界。',
      sampleBtn: '加载示例字幕',
      clearBtn: '清空',
      statusInitial: '尚未加载文件',
      outputFormatLabel: '目标格式',
      fpsLabel: '帧率校正（解决越往后越不同步）',
      fpsNone: '不修改帧率',
      stripSdhLabel: '清理听障音效注释（自动移除 [music]、(laughs)、♪ 等）',
      shiftSecondsLabel: '时间轴偏移（秒）',
      shiftMsLabel: '时间轴偏移（毫秒）',
      quickShiftLabel: '快捷微调',
      shiftHint: '填正数让字幕整体延后，填负数让字幕整体提前。适合整段字幕和画面固定差了几秒的情况。',
      previewLabel: '转换预览',
      previewPlaceholder: '转换后的字幕内容会实时显示在这里。',
      downloadBtn: '下载转换后的字幕',
      copyBtn: '复制结果',
      copiedBtn: '已复制！',
      resetShiftBtn: '重置',
      privacyNote:
        '隐私保障：所有转换都在浏览器本地通过 JavaScript 完成，不上传、不存储、不追踪——关掉页面，数据即刻清除。',
      afterDownloadHeading: '用得还顺手吗？',
      afterDownloadPitch:
        '欢迎订阅邮件通知，有新的浏览器小工具上线或字幕实用技巧时我们会发邮件告诉你。',
      steps: [
        {
          title: '导入字幕文件',
          body: '把 .srt、.vtt、.ass 或 .ssa 文件拖进虚线框，点击选择文件，或者直接粘贴字幕文本。工具会根据文件内容自动识别格式，哪怕后缀名写错了也没关系。',
        },
        {
          title: '选择目标格式并微调时间轴',
          body: '选好要导出的格式（SRT、VTT 或 ASS）。如果整段字幕比画面早了或晚了一点，填好偏移量（支持秒或毫秒）就会自动应用到每一条字幕，下方预览会实时更新。',
        },
        {
          title: '确认预览，一键下载',
          body: '如果原文件里有损坏或被跳过的条目，预览框上方会明确提醒，不会悄悄丢台词。下载时会保留原文件名，自动替换成新的后缀。',
        },
      ],
      formatsHeading: '这几种字幕格式有什么区别？',
      formats: [
        {
          name: 'SRT',
          body: ' 是最通用、最省心的纯文本字幕格式。主流剪辑软件、电视、播放器和 B 站、YouTube 等平台都支持。如果只需要台词和时间轴，不需要花哨样式，选 SRT 就对了。',
        },
        {
          name: 'WebVTT',
          body: ' 可以看作网页版的 SRT，专为浏览器和 HTML5 视频播放器设计（时间轴里用小数点而不是逗号）。做网页嵌入视频、在线课程时优先选 VTT。',
        },
        {
          name: 'ASS / SSA',
          body: ' 是字幕组最常用的特效字幕格式，支持自定义字体、颜色、位置和动态特效。把 ASS 转成 SRT 或 VTT 时会保留台词和时间轴，但样式会被去掉（简单格式存不下这些信息）；反过来转成 ASS 时，本工具会自动套用一套清爽的默认样式。',
        },
      ],
      callout: {
        heading: '看视频时需要实时生成字幕？',
        beforeLink:
          '这个工具主要用来处理已有的字幕文件。如果你希望在看视频时实时生成并翻译字幕，可以试试 ',
        linkText: 'SubLive',
        afterLink: '。',
      },
      faqHeading: '常见问题',
      faq: [
        {
          question: '这个字幕转换器真的完全免费吗？',
          answer:
            '是的，完全免费。所有处理都在你的浏览器本地完成，几乎没有服务器成本，所以不限文件数量、不加水印，也无需注册登录。',
        },
        {
          question: '我的字幕文件会被上传到服务器吗？',
          answer:
            '不会。文件完全由当前页面的 JavaScript 在本地读取和转换，全程不经过任何服务器。未发布的片源或私人录像的字幕也可以放心使用。',
        },
        {
          question: '整段字幕都慢了几秒，这个工具能修吗？',
          answer:
            '可以，用「时间轴偏移」功能就行。只要整段字幕的误差是固定的（比如整体早了 2.5 秒，就填 +2.5 秒），所有字幕都会一起平移对齐。但如果是越往后差得越多，那通常是视频帧率不匹配导致的，固定平移无法解决。',
        },
        {
          question: '转格式后，ASS 里的字体和特效会怎样？',
          answer:
            'SRT 和 VTT 格式本身不支持复杂样式，所以从 ASS 转出时只会保留文字和时间轴，字体、颜色和定位会被自动清理。如果你把其他格式转成 ASS，工具会生成一套简洁的默认样式，后续可以导入 Aegisub 等软件继续精调。',
        },
        {
          question: '支持翻译字幕或者直接从视频提取字幕吗？',
          answer:
            '不支持，这里只处理已有的字幕文件（格式互转与时间轴调整）。如果需要边看视频边实时生成和翻译字幕，可以看看 ',
          linkText: 'SubLive',
          afterLink: '。',
        },
      ],
      runtime: {
        noFile: '尚未加载文件',
        detectedFormat: '已识别为 {format} 格式 · 共 {count} 条字幕',
        batchSummary: '批量模式：共 {files} 个文件 · {count} 条字幕',
        batchFilesCount: '已选择 {files} 个文件',
        batchItemCues: '{count} 条',
        batchEditingLabel: '正在编辑：{name}（实时自动保存）',
        batchPreviewLabel: '转换预览：{name}',
        editedBadge: '已修改',
        revertBtn: '还原',
        batchSkippedFile: '{name}：无法识别为字幕文件，已跳过。',
        downloadZipBtn: '批量打包下载全部 {files} 个文件 (.zip)',
        removeBtn: '移除',
        sdhRemoved: '已清理 {count} 条纯音效/听障注释字幕。',
        unreadable: '无法识别为有效的字幕文件。',
        cueCount: '共 {count} 条字幕 → {format}',
        clamped: '有 {count} 条字幕平移后早于 00:00:00，已自动归零。',
        headsUp: '提示：\n• ',
        sampleText: `1
00:00:01,000 --> 00:00:03,500
大家好，欢迎回来。

2
00:00:04,000 --> 00:00:06,800
这一期，我们终于出发
去看看海边的日落。

3
00:00:07,200 --> 00:00:09,900
试着把时间轴往后调 +1 秒，
再转换成 VTT 或 ASS 格式看看效果。
`,
        sampleBaseName: 'sample',
        defaultBaseName: 'subtitles',
      },
    },
  },
};
