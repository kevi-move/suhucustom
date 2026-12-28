const SUPABASE_PUBLIC_URL =
  /^https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\//;

/** The optimizer rejects widths that are not part of next.config deviceSizes. */
const ALLOWED_WIDTHS = new Set([360, 390, 414, 640, 750, 828, 1080, 1200, 1920, 2048, 3840]);

/**
 * Route Supabase-hosted uploads through the Next.js image optimizer so browsers
 * receive resized AVIF/WebP instead of multi-hundred-kilobyte originals.
 */
export function optimizedImageSrc(src: string, width = 1200): string {
  if (!src || !SUPABASE_PUBLIC_URL.test(src)) return src;
  const safeWidth = ALLOWED_WIDTHS.has(width) ? width : 1080;
  const params = new URLSearchParams({ url: src, w: String(safeWidth), q: "75" });
  return `/_next/image?${params.toString()}`;
}

/**
 * Rewrites <img> tags inside CMS snapshots: the first image is fetched eagerly
 * with high priority, the rest stay lazy, and Supabase originals are optimized.
 */
export function optimizeImageMarkup(html: string): string {
  let isFirstImage = true;
  let preloadSrc = "";

  const output = html.replace(/<img\b([^>]*)>/gi, (match, attrs: string) => {
    const srcMatch = /src="([^"]+)"/i.exec(attrs);
    if (!srcMatch) return match;

    const originalSrc = srcMatch[1];
    const src = optimizedImageSrc(originalSrc, isFirstImage ? 1920 : 1080);
    let nextAttrs = attrs.replace(srcMatch[0], `src="${src}"`);

    if (isFirstImage) {
      preloadSrc = src;
      nextAttrs = nextAttrs.replace(/\sloading="lazy"/i, "");
      if (!/fetchpriority/i.test(nextAttrs)) nextAttrs += ' fetchpriority="high"';
      if (!/decoding=/i.test(nextAttrs)) nextAttrs += ' decoding="async"';
      isFirstImage = false;
    } else if (!/loading=/i.test(nextAttrs)) {
      nextAttrs += ' loading="lazy"';
    }

    return `<img${nextAttrs}>`;
  });

  return preloadSrc
    ? `<link rel="preload" as="image" href="${preloadSrc}" fetchpriority="high">${output}`
    : output;
}
