import { SUPPORTED_LOCALES, type Locale } from '../i18n/locales.ts';

export type ToolCategoryId = 'subtitles' | 'dev' | 'pdf' | 'image' | 'video';

export interface CategoryLabel {
  label: string;
  shortLabel: string;
}

export interface CategoryMeta {
  id: ToolCategoryId;
  copy: Record<Locale, CategoryLabel>;
}

export interface ToolCopy {
  name: string;
  shortName: string;
  description: string;
  cta: string;
}

export interface ToolEntry {
  id: string;
  slug: string;
  /** Base path without locale prefix, always leading and trailing slash. */
  path: string;
  category: ToolCategoryId;
  status: 'live' | 'planned';
  tags: string[];
  keywords: string[];
  /** Schema.org SoftwareApplication applicationCategory */
  applicationCategory: string;
  copy: Record<Locale, ToolCopy>;
}

export const SITE_URL = 'https://tools.ldtiger.com';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'subtitles',
    copy: {
      en: { label: 'Subtitles & Audio', shortLabel: 'Subtitles' },
      zh: { label: '字幕与音频', shortLabel: '字幕' },
      'zh-tw': { label: '字幕與音訊', shortLabel: '字幕' },
      ja: { label: '字幕・音声', shortLabel: '字幕' },
      ko: { label: '자막 · 오디오', shortLabel: '자막' },
      es: { label: 'Subtítulos y audio', shortLabel: 'Subtítulos' },
      fr: { label: 'Sous-titres & audio', shortLabel: 'Sous-titres' },
      de: { label: 'Untertitel & Audio', shortLabel: 'Untertitel' },
      pt: { label: 'Legendas e áudio', shortLabel: 'Legendas' },
      ru: { label: 'Субтитры и аудио', shortLabel: 'Субтитры' },
      ar: { label: 'الترجمة والصوت', shortLabel: 'الترجمة' },
      vi: { label: 'Phụ đề & Âm thanh', shortLabel: 'Phụ đề' },
    },
  },
  {
    id: 'dev',
    copy: {
      en: { label: 'Dev & Utility', shortLabel: 'Dev & Utility' },
      zh: { label: '开发与效率', shortLabel: '开发工具' },
      'zh-tw': { label: '開發與效率', shortLabel: '開發工具' },
      ja: { label: '開発・ユーティリティ', shortLabel: '開発ツール' },
      ko: { label: '개발 · 유틸리티', shortLabel: '개발 도구' },
      es: { label: 'Desarrollo y utilidades', shortLabel: 'Desarrollo' },
      fr: { label: 'Dev & utilitaires', shortLabel: 'Outils dev' },
      de: { label: 'Entwicklung & Tools', shortLabel: 'Entwicklung' },
      pt: { label: 'Desenvolvimento e utilitários', shortLabel: 'Dev' },
      ru: { label: 'Разработка и утилиты', shortLabel: 'Разработка' },
      ar: { label: 'التطوير والأدوات', shortLabel: 'التطوير' },
      vi: { label: 'Lập trình & Tiện ích', shortLabel: 'Lập trình' },
    },
  },
  {
    id: 'pdf',
    copy: {
      en: { label: 'PDF Tools', shortLabel: 'PDF' },
      zh: { label: 'PDF 工具', shortLabel: 'PDF' },
      'zh-tw': { label: 'PDF 工具', shortLabel: 'PDF' },
      ja: { label: 'PDF ツール', shortLabel: 'PDF' },
      ko: { label: 'PDF 도구', shortLabel: 'PDF' },
      es: { label: 'Herramientas PDF', shortLabel: 'PDF' },
      fr: { label: 'Outils PDF', shortLabel: 'PDF' },
      de: { label: 'PDF-Werkzeuge', shortLabel: 'PDF' },
      pt: { label: 'Ferramentas PDF', shortLabel: 'PDF' },
      ru: { label: 'Инструменты PDF', shortLabel: 'PDF' },
      ar: { label: 'أدوات PDF', shortLabel: 'PDF' },
      vi: { label: 'Công cụ PDF', shortLabel: 'PDF' },
    },
  },
  {
    id: 'image',
    copy: {
      en: { label: 'Image & GIF', shortLabel: 'Image & GIF' },
      zh: { label: '图片与 GIF', shortLabel: '图片' },
      'zh-tw': { label: '圖片與 GIF', shortLabel: '圖片' },
      ja: { label: '画像・GIF', shortLabel: '画像' },
      ko: { label: '이미지 · GIF', shortLabel: '이미지' },
      es: { label: 'Imágenes y GIF', shortLabel: 'Imágenes' },
      fr: { label: 'Images & GIF', shortLabel: 'Images' },
      de: { label: 'Bilder & GIF', shortLabel: 'Bilder' },
      pt: { label: 'Imagens e GIF', shortLabel: 'Imagens' },
      ru: { label: 'Изображения и GIF', shortLabel: 'Графика' },
      ar: { label: 'الصور و GIF', shortLabel: 'الصور' },
      vi: { label: 'Hình ảnh & GIF', shortLabel: 'Hình ảnh' },
    },
  },
  {
    id: 'video',
    copy: {
      en: { label: 'Video Tools', shortLabel: 'Video' },
      zh: { label: '视频工具', shortLabel: '视频' },
      'zh-tw': { label: '影片工具', shortLabel: '影片' },
      ja: { label: '動画ツール', shortLabel: '動画' },
      ko: { label: '동영상 도구', shortLabel: '동영상' },
      es: { label: 'Herramientas de video', shortLabel: 'Video' },
      fr: { label: 'Outils vidéo', shortLabel: 'Vidéo' },
      de: { label: 'Video-Werkzeuge', shortLabel: 'Video' },
      pt: { label: 'Ferramentas de vídeo', shortLabel: 'Vídeo' },
      ru: { label: 'Инструменты для видео', shortLabel: 'Видео' },
      ar: { label: 'أدوات الفيديو', shortLabel: 'فيديو' },
      vi: { label: 'Công cụ video', shortLabel: 'Video' },
    },
  },
];

/**
 * Single source of truth for all tools across the site.
 * Drives the homepage grid, category filter, header navigation, Cmd+K search,
 * related tools, footer internal links, and /llms.txt generation.
 */
export const TOOLS: ToolEntry[] = [
  {
    id: 'subtitle-converter',
    slug: 'subtitle-converter',
    path: '/subtitle-converter/',
    category: 'subtitles',
    status: 'live',
    tags: ['SRT', 'VTT', 'ASS'],
    keywords: ['srt', 'vtt', 'ass', 'subtitle', 'convert', 'shift', 'fps', 'sdh', '字幕', '转换', '时间轴', '字幕変換', '자막', 'subtítulos', 'sous-titres', 'untertitel', 'legendas', 'субтитры', 'ترجمة', 'phụ đề'],
    applicationCategory: 'MultimediaApplication',
    copy: {
      en: {
        name: 'Subtitle Converter',
        shortName: 'Subtitle Converter',
        description: 'Convert SRT, VTT, and ASS subtitles, shift timestamps, rescale FPS, and clean SDH tags in your browser.',
        cta: 'Open converter →',
      },
      zh: {
        name: '字幕格式转换',
        shortName: '字幕转换',
        description: '在浏览器本地转换 SRT、VTT、ASS 字幕，支持时间轴偏移、帧率换算与 SDH 清理。',
        cta: '打开转换工具 →',
      },
      'zh-tw': {
        name: '字幕格式轉換',
        shortName: '字幕轉換',
        description: '在瀏覽器本機轉換 SRT、VTT、ASS 字幕，支援時間軸平移、影格率換算與聽障註釋清理。',
        cta: '開啟轉換工具 →',
      },
      ja: {
        name: '字幕フォーマット変換',
        shortName: '字幕変換',
        description: 'SRT・VTT・ASS 字幕をブラウザ上で直接変換。タイミング調整、FPS 変換、SDH タグ除去にも対応。',
        cta: '変換ツールを開く →',
      },
      ko: {
        name: '자막 형식 변환기',
        shortName: '자막 변환',
        description: '브라우저에서 SRT, VTT, ASS 자막을 변환하고 싱크 조절, FPS 변환, 청각장애인용(SDH) 태그를 정리하세요.',
        cta: '변환기 열기 →',
      },
      es: {
        name: 'Conversor de subtítulos',
        shortName: 'Conversor',
        description: 'Convierte subtítulos SRT, VTT y ASS, ajusta el desfase, cambia los FPS y limpia etiquetas SDH directo en tu navegador.',
        cta: 'Abrir conversor →',
      },
      fr: {
        name: 'Convertisseur de sous-titres',
        shortName: 'Convertisseur',
        description: 'Convertissez vos sous-titres SRT, VTT et ASS, décalez les timings, adaptez les FPS et nettoyez les balises SDH dans votre navigateur.',
        cta: 'Ouvrir le convertisseur →',
      },
      de: {
        name: 'Untertitel-Konverter',
        shortName: 'Konverter',
        description: 'SRT-, VTT- und ASS-Untertitel direkt im Browser umwandeln, Timing verschieben, FPS anpassen und SDH-Tags entfernen.',
        cta: 'Konverter öffnen →',
      },
      pt: {
        name: 'Conversor de legendas',
        shortName: 'Conversor',
        description: 'Converta legendas SRT, VTT e ASS, ajuste o atraso, converta FPS e limpe tags SDH direto no navegador.',
        cta: 'Abrir conversor →',
      },
      ru: {
        name: 'Конвертер субтитров',
        shortName: 'Конвертер',
        description: 'Конвертируйте SRT, VTT и ASS, сдвигайте тайминг, пересчитывайте FPS и очищайте SDH-пометки прямо в браузере.',
        cta: 'Открыть конвертер →',
      },
      ar: {
        name: 'محوّل ملفات الترجمة',
        shortName: 'محوّل الترجمة',
        description: 'حوّل ترجمات SRT وVTT وASS، واضبط التوقيت ومعدل الإطارات وأزل وسوم SDH محلياً في متصفحك.',
        cta: 'فتح المحوّل ←',
      },
      vi: {
        name: 'Chuyển đổi định dạng phụ đề',
        shortName: 'Chuyển đổi',
        description: 'Chuyển đổi phụ đề SRT, VTT, ASS, dịch mốc thời gian, quy đổi FPS và lọc thẻ SDH ngay trên trình duyệt.',
        cta: 'Mở công cụ →',
      },
    },
  },
  {
    id: 'subtitle-split-merge',
    slug: 'subtitle-split-merge',
    path: '/subtitle-split-merge/',
    category: 'subtitles',
    status: 'live',
    tags: ['SRT', 'VTT', 'ASS'],
    keywords: ['split', 'merge', 'subtitle', 'cut', 'join', 'srt', 'vtt', 'ass', '字幕', '拆分', '合并', '分割', '結合', '분할', '병합', 'dividir', 'unir', 'couper', 'fusionner', 'teilen', 'zusammenführen', 'разделить', 'объединить', 'تقسيم', 'دمج', 'tách', 'ghép'],
    applicationCategory: 'MultimediaApplication',
    copy: {
      en: {
        name: 'Subtitle Split & Merge',
        shortName: 'Split & Merge',
        description: 'Split a subtitle at any timestamp or cue count, or merge several subtitle files into one continuous track.',
        cta: 'Open split & merge →',
      },
      zh: {
        name: '字幕拆分与合并',
        shortName: '拆分合并',
        description: '按时间点或条数拆分字幕文件，或将多段字幕顺序合并为一个连续文件。',
        cta: '打开拆分合并 →',
      },
      'zh-tw': {
        name: '字幕分割與合併',
        shortName: '分割合併',
        description: '依時間點或條數分割字幕檔案，或將多份字幕依時間順序合併成單一連續字幕。',
        cta: '開啟分割合併 →',
      },
      ja: {
        name: '字幕の分割・結合',
        shortName: '分割・結合',
        description: '指定した時刻や字幕数でファイルを分割したり、複数の字幕を時系列順に1つへ結合したりできます。',
        cta: '分割・結合を開く →',
      },
      ko: {
        name: '자막 분할 및 병합',
        shortName: '분할 · 병합',
        description: '원하는 시간이나 줄 수 기준으로 자막을 나누거나, 여러 자막 파일을 시간순으로 하나로 합칩니다.',
        cta: '분할 · 병합 열기 →',
      },
      es: {
        name: 'Dividir y unir subtítulos',
        shortName: 'Dividir y unir',
        description: 'Divide un subtítulo por marca de tiempo o número de líneas, o une varios archivos en una sola pista continua.',
        cta: 'Abrir herramienta →',
      },
      fr: {
        name: 'Couper & fusionner des sous-titres',
        shortName: 'Couper & fusionner',
        description: 'Découpez un fichier à un horodatage ou par nombre de répliques, ou fusionnez plusieurs sous-titres en une seule piste.',
        cta: 'Ouvrir l’outil →',
      },
      de: {
        name: 'Untertitel teilen & zusammenführen',
        shortName: 'Teilen & Vereinen',
        description: 'Untertitel an einem Zeitstempel oder nach Zeilenanzahl teilen, oder mehrere Dateien nahtlos zusammenführen.',
        cta: 'Werkzeug öffnen →',
      },
      pt: {
        name: 'Dividir e juntar legendas',
        shortName: 'Dividir e juntar',
        description: 'Divida uma legenda em qualquer ponto de tempo ou por quantidade de falas, ou junte vários arquivos em um só.',
        cta: 'Abrir ferramenta →',
      },
      ru: {
        name: 'Разделение и склейка субтитров',
        shortName: 'Нарезка и склейка',
        description: 'Разбейте субтитры по таймкоду или числу реплик, либо объедините несколько файлов в одну дорожку.',
        cta: 'Открыть инструмент →',
      },
      ar: {
        name: 'تقسيم ودمج الترجمات',
        shortName: 'تقسيم ودمج',
        description: 'قسّم ملف الترجمة عند توقيت محدد أو بعدد أسطر، أو ادمج عدة ملفات في مسار واحد متواصل.',
        cta: 'فتح الأداة ←',
      },
      vi: {
        name: 'Tách & Ghép phụ đề',
        shortName: 'Tách & Ghép',
        description: 'Tách tệp phụ đề theo mốc thời gian hoặc số dòng, hoặc gộp nhiều tệp thành một bản liền mạch.',
        cta: 'Mở công cụ →',
      },
    },
  },
  {
    id: 'subtitle-bilingual-merge',
    slug: 'subtitle-bilingual-merge',
    path: '/subtitle-bilingual-merge/',
    category: 'subtitles',
    status: 'live',
    tags: ['Bilingual', 'ASS', 'SRT'],
    keywords: ['bilingual', 'dual', 'subtitle', 'merge', 'chinese', 'english', '双语', '字幕', '合并', '雙語', 'バイリンガル', '이중 자막', 'bilingüe', 'bilingue', 'zweisprachig', 'bilíngue', 'двуязычные', 'ثنائية اللغة', 'song ngữ'],
    applicationCategory: 'MultimediaApplication',
    copy: {
      en: {
        name: 'Bilingual Subtitle Merger',
        shortName: 'Bilingual Merge',
        description: 'Combine two language subtitle files cue by cue into one bilingual SRT, VTT, or dual-style ASS file.',
        cta: 'Open bilingual merger →',
      },
      zh: {
        name: '双语字幕合并',
        shortName: '双语合并',
        description: '将两种语言的字幕按时间轴逐条对齐合并为双语 SRT、VTT 或双样式 ASS。',
        cta: '打开双语合并 →',
      },
      'zh-tw': {
        name: '雙語字幕合併',
        shortName: '雙語合併',
        description: '將兩種語言的字幕依時間軸逐條對齊，合併為雙語 SRT、VTT 或雙樣式 ASS 檔案。',
        cta: '開啟雙語合併 →',
      },
      ja: {
        name: 'バイリンガル字幕作成',
        shortName: '2言語字幕',
        description: '2つの言語の字幕をタイムコードで対照結合し、2言語 SRT / VTT や2スタイル ASS を生成します。',
        cta: '作成ツールを開く →',
      },
      ko: {
        name: '이중 언어 자막 병합',
        shortName: '이중 자막',
        description: '두 언어의 자막을 타임라인에 맞춰 짝지어 이중 자막 SRT, VTT 또는 듀얼 스타일 ASS로 합칩니다.',
        cta: '이중 자막 열기 →',
      },
      es: {
        name: 'Fusión de subtítulos bilingües',
        shortName: 'Bilingüe',
        description: 'Combina dos subtítulos en distintos idiomas línea por línea en un archivo SRT, VTT o ASS con doble estilo.',
        cta: 'Abrir fusionador →',
      },
      fr: {
        name: 'Fusion de sous-titres bilingues',
        shortName: 'Bilingue',
        description: 'Associez deux pistes de sous-titres réplique par réplique en un fichier bilingue SRT, VTT ou ASS à double style.',
        cta: 'Ouvrir l’outil bilingue →',
      },
      de: {
        name: 'Zweisprachige Untertitel erstellen',
        shortName: 'Zweisprachig',
        description: 'Zwei Untertitelspuren zeitgenau zu einer zweisprachigen SRT-, VTT- oder Dual-Style-ASS-Datei kombinieren.',
        cta: 'Tool öffnen →',
      },
      pt: {
        name: 'Mesclador de legendas bilíngues',
        shortName: 'Bilíngue',
        description: 'Combine duas legendas em idiomas diferentes fala por fala em um arquivo SRT, VTT ou ASS com estilo duplo.',
        cta: 'Abrir mesclador →',
      },
      ru: {
        name: 'Двуязычные субтитры',
        shortName: 'Двуязычные',
        description: 'Объедините две языковые дорожки по таймингам в один двуязычный файл SRT, VTT или ASS с двумя стилями.',
        cta: 'Открыть объединитель →',
      },
      ar: {
        name: 'دمج الترجمة ثنائية اللغة',
        shortName: 'ثنائية اللغة',
        description: 'ادمج ملفّي ترجمة بلغتين مختلفتين سطراً بسطر في ملف SRT أو VTT أو ASS بنمط مزدوج.',
        cta: 'فتح أداة الدمج ←',
      },
      vi: {
        name: 'Ghép phụ đề song ngữ',
        shortName: 'Song ngữ',
        description: 'Ghép hai tệp phụ đề khác ngôn ngữ theo mốc thời gian thành một tệp SRT, VTT hoặc ASS hai kiểu chữ.',
        cta: 'Mở công cụ ghép →',
      },
    },
  },
  {
    id: 'timestamp-converter',
    slug: 'timestamp-converter',
    path: '/timestamp-converter/',
    category: 'dev',
    status: 'live',
    tags: ['Unix', 'Epoch', 'ISO 8601'],
    keywords: ['timestamp', 'unix', 'epoch', 'milliseconds', 'ms', 'iso', 'date', 'time', 'utc', 'timezone', '时间戳', '日期', '毫秒', '时区', '時間戳', 'タイムスタンプ', '타임스탬프', 'marca de tiempo', 'horodatage', 'zeitstempel', 'таймстамп', 'طابع زمني', 'dấu thời gian'],
    applicationCategory: 'DeveloperApplication',
    copy: {
      en: {
        name: 'Unix Timestamp Converter',
        shortName: 'Timestamp',
        description: 'Auto-detect 10/13/16/19-digit Unix timestamps or ISO dates and convert across timezones instantly in your browser.',
        cta: 'Open timestamp tool →',
      },
      zh: {
        name: 'Unix 时间戳转换',
        shortName: '时间戳转换',
        description: '自动识别 10/13/16/19 位时间戳与 ISO 日期，实时对照多时区并附带多语言代码速查。',
        cta: '打开时间戳工具 →',
      },
      'zh-tw': {
        name: 'Unix 時間戳轉換',
        shortName: '時間戳轉換',
        description: '自動辨識 10/13/16/19 位時間戳與 ISO 日期，即時對照多時區並附各語言程式碼速查。',
        cta: '開啟時間戳工具 →',
      },
      ja: {
        name: 'Unix タイムスタンプ変換',
        shortName: 'タイムスタンプ',
        description: '10/13/16/19 桁の Unix 時間や ISO 日時を自動判別し、複数タイムゾーンへ即座に変換します。',
        cta: '変換ツールを開く →',
      },
      ko: {
        name: 'Unix 타임스탬프 변환기',
        shortName: '타임스탬프',
        description: '10/13/16/19자리 Unix 타임스탬프와 ISO 날짜를 자동 인식해 여러 시간대로 즉시 변환합니다.',
        cta: '타임스탬프 열기 →',
      },
      es: {
        name: 'Conversor de marcas Unix',
        shortName: 'Timestamp',
        description: 'Detecta automáticamente timestamps Unix de 10/13/16/19 dígitos o fechas ISO y conviértelos entre zonas horarias.',
        cta: 'Abrir conversor →',
      },
      fr: {
        name: 'Convertisseur de timestamp Unix',
        shortName: 'Timestamp',
        description: 'Détectez automatiquement les timestamps Unix (10/13/16/19 chiffres) ou dates ISO et convertissez-les par fuseau horaire.',
        cta: 'Ouvrir le convertisseur →',
      },
      de: {
        name: 'Unix-Zeitstempel-Konverter',
        shortName: 'Zeitstempel',
        description: 'Erkennt automatisch 10/13/16/19-stellige Unix-Zeitstempel oder ISO-Daten und rechnet sie sofort in Zeitzonen um.',
        cta: 'Konverter öffnen →',
      },
      pt: {
        name: 'Conversor de Timestamp Unix',
        shortName: 'Timestamp',
        description: 'Detecte automaticamente timestamps Unix de 10/13/16/19 dígitos ou datas ISO e converta entre fusos horários.',
        cta: 'Abrir conversor →',
      },
      ru: {
        name: 'Конвертер Unix Timestamp',
        shortName: 'Timestamp',
        description: 'Автоопределение 10/13/16/19-значных Unix-меток и дат ISO с мгновенным переводом по часовым поясам.',
        cta: 'Открыть конвертер →',
      },
      ar: {
        name: 'محوّل الطابع الزمني Unix',
        shortName: 'الطابع الزمني',
        description: 'تعرّف تلقائياً على طوابع Unix الزمنية (10/13/16/19 رقماً) أو تواريخ ISO وحوّلها عبر المناطق الزمنية فوراً.',
        cta: 'فتح الأداة ←',
      },
      vi: {
        name: 'Chuyển đổi Unix Timestamp',
        shortName: 'Timestamp',
        description: 'Tự nhận diện Unix timestamp 10/13/16/19 chữ số hoặc ngày ISO và quy đổi múi giờ tức thì trên trình duyệt.',
        cta: 'Mở công cụ →',
      },
    },
  },
  {
    id: 'x-video-downloader',
    slug: 'x-video-downloader',
    path: '/x-video-downloader/',
    category: 'video',
    status: 'live',
    tags: ['X', 'Twitter', 'MP4'],
    keywords: ['twitter video downloader', 'x video downloader', 'download twitter video', 'download x video', 'save twitter video', 'mp4', '推特视频下载', 'x视频下载', 'twitter影片下載', 'x影片下載', 'ツイッター動画保存', 'x動画ダウンロード', '트위터 동영상 다운로드', 'descargar video de twitter', 'descargar video de x', 'télécharger vidéo twitter', 'télécharger vidéo x', 'twitter video herunterladen', 'baixar vídeo do twitter', 'baixar vídeo do x', 'скачать видео из твиттера', 'скачать видео x', 'تحميل فيديو تويتر', 'تحميل فيديو x', 'tải video twitter', 'tải video x'],
    applicationCategory: 'MultimediaApplication',
    copy: {
      en: {
        name: 'X (Twitter) Video Downloader',
        shortName: 'X Video Downloader',
        description: 'Paste an X (Twitter) post link and download its video as MP4 in every available quality, up to 1080p. Free, no sign-up.',
        cta: 'Open downloader →',
      },
      zh: {
        name: 'X (Twitter) 视频下载',
        shortName: 'X 视频下载',
        description: '粘贴 X（Twitter）帖子链接，下载帖内视频的各清晰度 MP4，最高 1080p。免费、免登录。',
        cta: '打开下载工具 →',
      },
      'zh-tw': {
        name: 'X (Twitter) 影片下載',
        shortName: 'X 影片下載',
        description: '貼上 X（Twitter）貼文連結，下載貼文內影片的各畫質 MP4，最高 1080p。免費、免登入。',
        cta: '開啟下載工具 →',
      },
      ja: {
        name: 'X (Twitter) 動画ダウンロード',
        shortName: 'X 動画保存',
        description: 'X（Twitter）の投稿リンクを貼るだけで、動画を最大1080pまでの各画質MP4で保存できます。無料・登録不要。',
        cta: 'ダウンローダーを開く →',
      },
      ko: {
        name: 'X (Twitter) 동영상 다운로드',
        shortName: 'X 동영상 다운로드',
        description: 'X(Twitter) 게시물 링크를 붙여넣으면 동영상을 최대 1080p까지 화질별 MP4로 다운로드할 수 있습니다. 무료, 로그인 불필요.',
        cta: '다운로더 열기 →',
      },
      es: {
        name: 'Descargar videos de X (Twitter)',
        shortName: 'Videos de X',
        description: 'Pega el enlace de una publicación de X (Twitter) y descarga su video en MP4 en todas las calidades disponibles, hasta 1080p. Gratis y sin registro.',
        cta: 'Abrir descargador →',
      },
      fr: {
        name: 'Télécharger une vidéo X (Twitter)',
        shortName: 'Vidéo X',
        description: 'Collez le lien d’un post X (Twitter) et téléchargez sa vidéo en MP4 dans toutes les qualités disponibles, jusqu’en 1080p. Gratuit, sans inscription.',
        cta: 'Ouvrir le téléchargeur →',
      },
      de: {
        name: 'X (Twitter) Video herunterladen',
        shortName: 'X Video Download',
        description: 'Link zu einem X-(Twitter-)Beitrag einfügen und das Video als MP4 in allen verfügbaren Qualitäten bis 1080p herunterladen. Kostenlos, ohne Anmeldung.',
        cta: 'Downloader öffnen →',
      },
      pt: {
        name: 'Baixar vídeo do X (Twitter)',
        shortName: 'Vídeo do X',
        description: 'Cole o link de uma publicação do X (Twitter) e baixe o vídeo em MP4 em todas as qualidades disponíveis, até 1080p. Grátis e sem cadastro.',
        cta: 'Abrir baixador →',
      },
      ru: {
        name: 'Скачать видео из X (Twitter)',
        shortName: 'Видео из X',
        description: 'Вставьте ссылку на пост в X (Twitter) и скачайте видео в MP4 во всех доступных качествах, до 1080p. Бесплатно и без регистрации.',
        cta: 'Открыть загрузчик →',
      },
      ar: {
        name: 'تحميل فيديو X (Twitter)',
        shortName: 'فيديو X',
        description: 'الصق رابط منشور على X (Twitter) وحمّل الفيديو بصيغة MP4 بكل الجودات المتاحة حتى 1080p. مجاناً ودون تسجيل.',
        cta: 'فتح أداة التحميل ←',
      },
      vi: {
        name: 'Tải video X (Twitter)',
        shortName: 'Tải video X',
        description: 'Dán liên kết bài đăng X (Twitter) và tải video MP4 ở mọi chất lượng có sẵn, tối đa 1080p. Miễn phí, không cần đăng nhập.',
        cta: 'Mở công cụ tải →',
      },
    },
  },
];

export function getLiveTools(): ToolEntry[] {
  return TOOLS.filter((t) => t.status === 'live');
}

export function getActiveCategories(): CategoryMeta[] {
  const liveCats = new Set(getLiveTools().map((t) => t.category));
  return CATEGORIES.filter((c) => liveCats.has(c.id));
}

export function getToolsByCategory(category: ToolCategoryId): ToolEntry[] {
  return getLiveTools().filter((t) => t.category === category);
}

export function getToolBySlug(slug: string): ToolEntry | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(currentSlug: string, limit = 3): ToolEntry[] {
  const current = getToolBySlug(currentSlug);
  const others = getLiveTools().filter((t) => t.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCat = others.filter((t) => t.category === current.category);
  const diffCat = others.filter((t) => t.category !== current.category);
  return [...sameCat, ...diffCat].slice(0, limit);
}

export interface SearchIndexItem {
  id: string;
  name: string;
  description: string;
  path: string;
  category: ToolCategoryId;
  categoryLabel: string;
  tags: string[];
  searchText: string;
}

export function buildSearchIndex(locale: Locale, localize: (path: string, locale: Locale) => string): SearchIndexItem[] {
  const catMap = new Map(CATEGORIES.map((c) => [c.id, c.copy[locale].label]));
  return getLiveTools().map((t) => {
    const copy = t.copy[locale];
    const allLocalizedStrings = SUPPORTED_LOCALES.flatMap((loc) => [t.copy[loc].name, t.copy[loc].description]);
    return {
      id: t.id,
      name: copy.name,
      description: copy.description,
      path: localize(t.path, locale),
      category: t.category,
      categoryLabel: catMap.get(t.category) || t.category,
      tags: t.tags,
      searchText: [
        ...allLocalizedStrings,
        ...t.tags,
        ...t.keywords,
      ]
        .join(' ')
        .toLowerCase(),
    };
  });
}
