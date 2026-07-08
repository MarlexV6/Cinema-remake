const YOUTUBE_ID_PATTERNS = [
  /(?:youtube\.com\/embed\/)([^?&/]+)/,
  /(?:youtube-nocookie\.com\/embed\/)([^?&/]+)/,
  /(?:youtube\.com\/watch\?v=)([^&]+)/,
  /(?:youtu\.be\/)([^?&/]+)/,
];

export const getYoutubeVideoId = (url) => {
  if (!url || typeof url !== 'string') return null;

  for (const pattern of YOUTUBE_ID_PATTERNS) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return null;
};

export const getYoutubeEmbedUrl = (url) => {
  const videoId = getYoutubeVideoId(url);
  if (!videoId) return url || null;
  return `https://www.youtube-nocookie.com/embed/${videoId}`;
};

export const getYoutubeWatchUrl = (url) => {
  const videoId = getYoutubeVideoId(url);
  if (!videoId) return url || null;
  return `https://www.youtube.com/watch?v=${videoId}`;
};

export const buildYoutubeEmbedSrc = (embedUrl) => {
  if (!embedUrl) return '';

  const origin = typeof window !== 'undefined'
    ? encodeURIComponent(window.location.origin)
    : '';

  const params = new URLSearchParams({ rel: '0' });
  if (origin) params.set('origin', origin);

  return `${embedUrl}?${params.toString()}`;
};