/**
 * Pure logic for the X (Twitter) video downloader.
 *
 * Resolution goes through the public FxTwitter API (primary) and vxTwitter
 * API (fallback); both were verified live to return CORS-enabled JSON and
 * direct video.twimg.com MP4 variants. This module only parses ids and
 * normalizes those payloads — no network calls here, so it is unit-testable.
 */

export interface XVideoFormat {
  url: string;
  bitrate: number;
  width: number;
  height: number;
}

export interface XVideoItem {
  /** True when the media belongs to the quoted post rather than the post itself. */
  quoted: boolean;
  thumbnail: string;
  /** Duration in seconds, 0 when unknown. */
  duration: number;
  /** MP4 variants, highest bitrate first. */
  formats: XVideoFormat[];
}

export interface XPhotoItem {
  quoted: boolean;
  url: string;
}

export interface XResolvedPost {
  author: string;
  text: string;
  videos: XVideoItem[];
  photos: XPhotoItem[];
}

/**
 * Extract a post id from a pasted X/Twitter link, share text containing a
 * link, or a bare numeric id. Returns null when nothing looks like an id.
 */
export function parseTweetId(input: string): string | null {
  if (!input) return null;
  const s = String(input).trim();
  const m = s.match(/status(?:es)?\/(\d{5,})/);
  if (m) return m[1];
  if (/^\d{10,}$/.test(s)) return s;
  const any = s.match(/\b(\d{15,20})\b/);
  return any ? any[1] : null;
}

export function resolutionFromUrl(url: string): { width: number; height: number } | null {
  const m = String(url).match(/\/(\d{2,5})x(\d{2,5})\//);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}

export function formatBytes(bytes: number): string {
  if (!bytes || !Number.isFinite(bytes)) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function formatDuration(seconds: number): string {
  if (!seconds) return '';
  const sec = Math.round(seconds);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

/** Rough file size from bitrate (bits/s) and duration (s). 0 when unknown. */
export function estimateBytes(bitrate: number, durationSeconds: number): number {
  if (!bitrate || !durationSeconds) return 0;
  return (bitrate * durationSeconds) / 8;
}

/** pbs.twimg.com serves the original image when name=orig is appended. */
export function originalPhotoUrl(url: string): string {
  return url + (url.includes('?') ? '&' : '?') + 'name=orig';
}

export function buildDownloadFilename(
  author: string,
  id: string,
  format: XVideoFormat,
  index: number,
  total: number,
): string {
  const base = `${author || 'x'}-${id}${total > 1 ? `-${index + 1}` : ''}`;
  const res = format.width && format.height ? `-${format.width}x${format.height}` : '';
  return `${base}${res}.mp4`;
}

interface FxFormat {
  url?: string;
  bitrate?: number;
  container?: string;
}

interface FxMediaItem {
  type?: string;
  url?: string;
  thumbnail_url?: string;
  duration?: number;
  width?: number;
  height?: number;
  formats?: FxFormat[];
}

interface FxTweet {
  author?: { screen_name?: string };
  text?: string;
  media?: { all?: FxMediaItem[] };
  quote?: { media?: { all?: FxMediaItem[] } };
}

/**
 * Normalize an FxTwitter `tweet` object. Video/gif items carry formats[]
 * with one MP4 per bitrate; photos carry a plain url. Quoted-post media is
 * collected too and flagged with `quoted`.
 */
export function extractFromFx(tweet: FxTweet | null | undefined): XResolvedPost {
  const out: XResolvedPost = { author: '', text: '', videos: [], photos: [] };
  if (!tweet) return out;
  out.author = tweet.author?.screen_name || '';
  out.text = tweet.text || '';

  const collect = (media: { all?: FxMediaItem[] } | undefined, quoted: boolean) => {
    for (const item of media?.all || []) {
      if (item.type === 'video' || item.type === 'gif') {
        const formats = (item.formats || [])
          .filter((f) => f.url && (f.container === 'mp4' || /\.mp4(\?|$)/.test(f.url)))
          .map((f) => {
            const r = resolutionFromUrl(f.url as string);
            return {
              url: f.url as string,
              bitrate: f.bitrate || 0,
              width: r?.width || item.width || 0,
              height: r?.height || item.height || 0,
            };
          })
          .sort((a, b) => b.bitrate - a.bitrate);
        if (!formats.length && item.url) {
          formats.push({ url: item.url, bitrate: 0, width: item.width || 0, height: item.height || 0 });
        }
        if (formats.length) {
          out.videos.push({
            quoted,
            thumbnail: item.thumbnail_url || '',
            duration: item.duration || 0,
            formats,
          });
        }
      } else if (item.type === 'photo' && item.url) {
        out.photos.push({ quoted, url: item.url });
      }
    }
  };

  collect(tweet.media, false);
  if (tweet.quote) collect(tweet.quote.media, true);
  return out;
}

interface VxMediaItem {
  type?: string;
  url?: string;
  thumbnail_url?: string;
  duration_millis?: number;
  size?: { width?: number; height?: number };
}

interface VxPost {
  user_screen_name?: string;
  text?: string;
  media_extended?: VxMediaItem[];
}

/**
 * Normalize a vxTwitter response. Each video has a single (highest quality)
 * direct MP4 url; images come through as type "image".
 */
export function extractFromVx(d: VxPost | null | undefined): XResolvedPost {
  const out: XResolvedPost = { author: '', text: '', videos: [], photos: [] };
  if (!d) return out;
  out.author = d.user_screen_name || '';
  out.text = d.text || '';
  for (const item of d.media_extended || []) {
    if ((item.type === 'video' || item.type === 'gif') && item.url) {
      out.videos.push({
        quoted: false,
        thumbnail: item.thumbnail_url || '',
        duration: (item.duration_millis || 0) / 1000,
        formats: [
          {
            url: item.url,
            bitrate: 0,
            width: item.size?.width || 0,
            height: item.size?.height || 0,
          },
        ],
      });
    } else if (item.type === 'image' && item.url) {
      out.photos.push({ quoted: false, url: item.url });
    }
  }
  return out;
}
