// Sanity's image CDN resizes on the fly through URL parameters, so no image library is needed.

function sized(url, width, height) {
  const params = new URLSearchParams({ w: String(width), auto: 'format', q: '75' });
  if (height) {
    params.set('h', String(height));
    params.set('fit', 'crop');
  } else {
    params.set('fit', 'max');
  }
  return `${url}?${params.toString()}`;
}

function build(url, widths, sizes, ratio) {
  const h = (w) => (ratio ? Math.round(w * ratio) : undefined);
  return {
    src: sized(url, widths[Math.floor(widths.length / 2)], h(widths[Math.floor(widths.length / 2)])),
    srcSet: widths.map((w) => `${sized(url, w, h(w))} ${w}w`).join(', '),
    sizes,
  };
}

/** 16:9 crops for post cards. */
export function cardImage(url) {
  return build(url, [400, 640, 960], '(min-width: 1024px) 352px, (min-width: 640px) 45vw, 92vw', 9 / 16);
}

/** 16:9 crop for the article hero. */
export function heroImage(url) {
  return build(url, [640, 960, 1280], '(min-width: 768px) 672px, 100vw', 9 / 16);
}

/** Uncropped image for the article body. */
export function bodyImage(url) {
  return build(url, [480, 800, 1200], '(min-width: 768px) 672px, 100vw');
}

/** 1200x630 crop for OpenGraph / Twitter cards. */
export function socialImage(url) {
  return sized(url, 1200, 630);
}
