const SITE_ORIGIN = 'https://yashwanth-sai-portfolio-beta.vercel.app';
const DEFAULT_TITLE = 'Surisetty Yashwanth Sai | AI & Full-Stack Developer';
const DEFAULT_DESCRIPTION =
  'Portfolio of Surisetty Yashwanth Sai — B.Tech CSE (AI & ML) student focused on AI engineering, backend systems, and full-stack development. Explore CivicAI, FinSight AI, ResQ-AI, and internship-ready software work.';
const OG_IMAGE_URL = `${SITE_ORIGIN}/assets/images/og-preview.png`;

function setMetaContent(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) {
    el.setAttribute('content', value);
  }
}

export function applyPageMeta({ title, description, canonicalPath = '/' } = {}) {
  const nextTitle = title || DEFAULT_TITLE;
  const nextDescription = description || DEFAULT_DESCRIPTION;
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const fullUrl = `${SITE_ORIGIN}${normalizedPath}`;

  document.title = nextTitle;
  setMetaContent('meta[name="description"]', nextDescription);
  setMetaContent('meta[property="og:title"]', nextTitle);
  setMetaContent('meta[property="og:description"]', nextDescription);
  setMetaContent('meta[property="og:url"]', fullUrl);
  setMetaContent('meta[property="og:image"]', OG_IMAGE_URL);
  setMetaContent('meta[name="twitter:title"]', nextTitle);
  setMetaContent('meta[name="twitter:description"]', nextDescription);
  setMetaContent('meta[name="twitter:image"]', OG_IMAGE_URL);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', fullUrl);
  }
}
