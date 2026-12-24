import assert from 'node:assert/strict';
import test from 'node:test';
import {
  parseTweetId,
  extractFromFx,
  extractFromVx,
  resolutionFromUrl,
  formatBytes,
  formatDuration,
  estimateBytes,
  originalPhotoUrl,
  buildDownloadFilename,
} from '../src/lib/x-video.ts';

test('parseTweetId accepts links, share text, and bare ids', () => {
  assert.equal(parseTweetId('https://x.com/zahT3zuo/status/2127988198144127098'), '2127988198144127098');
  assert.equal(parseTweetId('https://twitter.com/someone/status/2132160776328626464?s=20'), '2132160776328626464');
  assert.equal(parseTweetId('https://x.com/i/status/2132160776328626464'), '2132160776328626464');
  assert.equal(parseTweetId('看这个视频 https://x.com/a/status/2127988198144127098 太好笑了'), '2127988198144127098');
  assert.equal(parseTweetId('2127988198144127098'), '2127988198144127098');
  assert.equal(parseTweetId('  https://mobile.twitter.com/a/statuses/2127988198144127098  '), '2127988198144127098');
});

test('parseTweetId rejects non-links', () => {
  assert.equal(parseTweetId(''), null);
  assert.equal(parseTweetId('hello world'), null);
  assert.equal(parseTweetId('https://x.com/zahT3zuo'), null);
  assert.equal(parseTweetId('12345'), null);
});

// Fixture mirrors the live FxTwitter payload verified for post 2127988198144127098:
// one video with m3u8 + four MP4 variants (480x270 … 1920x1080).
const fxTweet = {
  author: { screen_name: 'zahT3zuo' },
  text: 'a short film',
  media: {
    all: [
      {
        type: 'video',
        url: 'https://video.twimg.com/amplify_video/2127988150899441664/vid/avc1/1920x1080/1NNLVzEIUUuCP9Gf.mp4?tag=29',
        thumbnail_url: 'https://pbs.twimg.com/media/HYgh8tsaYAAR1VR.jpg',
        duration: 24,
        width: 1920,
        height: 1080,
        formats: [
          {
            url: 'https://video.twimg.com/amplify_video/2127988150899441664/pl/9H39GDemRfu-Ud8S.m3u8?tag=29&v=cfc',
            container: 'm3u8',
          },
          {
            url: 'https://video.twimg.com/amplify_video/2127988150899441664/vid/avc1/480x270/9KC6hO3n3QHBrZQM.mp4?tag=29',
            bitrate: 256000,
            container: 'mp4',
            codec: 'h264',
          },
          {
            url: 'https://video.twimg.com/amplify_video/2127988150899441664/vid/avc1/1920x1080/1NNLVzEIUUuCP9Gf.mp4?tag=29',
            bitrate: 10368000,
            container: 'mp4',
            codec: 'h264',
          },
          {
            url: 'https://video.twimg.com/amplify_video/2127988150899441664/vid/avc1/640x360/jkPhgPfXfhVtcs00.mp4?tag=29',
            bitrate: 832000,
            container: 'mp4',
            codec: 'h264',
          },
          {
            url: 'https://video.twimg.com/amplify_video/2127988150899441664/vid/avc1/1280x720/bqpt6JIpWNg9WO1j.mp4?tag=29',
            bitrate: 2176000,
            container: 'mp4',
            codec: 'h264',
          },
        ],
      },
      { type: 'photo', url: 'https://pbs.twimg.com/media/EXAMPLE.jpg' },
    ],
  },
  quote: {
    media: {
      all: [
        {
          type: 'video',
          url: 'https://video.twimg.com/ext_tw_video/1/pu/vid/720x1280/abc.mp4?tag=12',
          thumbnail_url: 'https://pbs.twimg.com/ext_tw_video_thumb/1/pu/img/abc.jpg',
          duration: 108.669,
          width: 720,
          height: 1280,
          formats: [
            {
              url: 'https://video.twimg.com/ext_tw_video/1/pu/vid/320x568/def.mp4?tag=12',
              bitrate: 632000,
              container: 'mp4',
            },
            {
              url: 'https://video.twimg.com/ext_tw_video/1/pu/vid/720x1280/abc.mp4?tag=12',
              bitrate: 2176000,
              container: 'mp4',
            },
          ],
        },
      ],
    },
  },
};

test('extractFromFx lists MP4 qualities highest-first and skips m3u8', () => {
  const out = extractFromFx(fxTweet);
  assert.equal(out.author, 'zahT3zuo');
  assert.equal(out.videos.length, 2);
  const main = out.videos[0];
  assert.equal(main.quoted, false);
  assert.equal(main.duration, 24);
  assert.deepEqual(
    main.formats.map((f) => `${f.width}x${f.height}`),
    ['1920x1080', '1280x720', '640x360', '480x270'],
  );
  assert.ok(main.formats.every((f) => f.url.includes('.mp4')));
  assert.equal(out.photos.length, 1);
  assert.equal(out.photos[0].quoted, false);
});

test('extractFromFx flags quoted-post media', () => {
  const out = extractFromFx(fxTweet);
  const quoted = out.videos[1];
  assert.equal(quoted.quoted, true);
  assert.deepEqual(
    quoted.formats.map((f) => f.height),
    [1280, 568],
  );
});

test('extractFromFx handles no-media and missing posts', () => {
  assert.deepEqual(extractFromFx({ author: { screen_name: 'a' }, text: 'hi' }).videos, []);
  assert.deepEqual(extractFromFx(null), { author: '', text: '', videos: [], photos: [] });
  assert.deepEqual(extractFromFx(undefined).photos, []);
});

// Fixture mirrors the live vxTwitter payload verified for post 2132160776328626464.
test('extractFromVx maps media_extended videos and images', () => {
  const out = extractFromVx({
    user_screen_name: 'harfsertEbrahem',
    text: 'dancers',
    media_extended: [
      {
        type: 'video',
        url: 'https://video.twimg.com/amplify_video/2132160679289229313/vid/avc1/720x1280/DDYG1wI0M9poRkyg.mp4',
        thumbnail_url: 'https://pbs.twimg.com/amplify_video_thumb/2132160679289229313/img/tA_e1yuSAMy6Gdby.jpg',
        duration_millis: 108669,
        size: { width: 720, height: 1280 },
      },
      { type: 'image', url: 'https://pbs.twimg.com/media/EXAMPLE.jpg' },
    ],
  });
  assert.equal(out.author, 'harfsertEbrahem');
  assert.equal(out.videos.length, 1);
  assert.equal(out.videos[0].formats[0].width, 720);
  assert.equal(out.videos[0].formats[0].height, 1280);
  assert.ok(Math.abs(out.videos[0].duration - 108.669) < 0.001);
  assert.equal(out.photos.length, 1);
  assert.deepEqual(extractFromVx({ media_extended: [] }).videos, []);
  assert.deepEqual(extractFromVx(null).videos, []);
});

test('formatters and filename helpers', () => {
  assert.deepEqual(resolutionFromUrl('https://video.twimg.com/vid/avc1/1280x720/x.mp4?tag=29'), {
    width: 1280,
    height: 720,
  });
  assert.equal(resolutionFromUrl('https://video.twimg.com/tweet_video/abc.mp4'), null);
  assert.equal(formatBytes(512 * 1024), '512 KB');
  assert.equal(formatBytes(31.1 * 1024 * 1024), '31.1 MB');
  assert.equal(formatBytes(0), '');
  assert.equal(formatDuration(108.669), '1:49');
  assert.equal(formatDuration(24), '0:24');
  assert.equal(estimateBytes(10368000, 24), 31104000);
  assert.equal(estimateBytes(0, 24), 0);
  assert.equal(originalPhotoUrl('https://pbs.twimg.com/media/a.jpg'), 'https://pbs.twimg.com/media/a.jpg?name=orig');
  assert.equal(
    originalPhotoUrl('https://pbs.twimg.com/media/a.jpg?format=jpg'),
    'https://pbs.twimg.com/media/a.jpg?format=jpg&name=orig',
  );
  const fmt = { url: 'u', bitrate: 1, width: 1920, height: 1080 };
  assert.equal(buildDownloadFilename('zahT3zuo', '2127988198144127098', fmt, 0, 1), 'zahT3zuo-2127988198144127098-1920x1080.mp4');
  assert.equal(buildDownloadFilename('a', '123', fmt, 1, 3), 'a-123-2-1920x1080.mp4');
  assert.equal(buildDownloadFilename('', '123', { url: 'u', bitrate: 0, width: 0, height: 0 }, 0, 1), 'x-123.mp4');
});
