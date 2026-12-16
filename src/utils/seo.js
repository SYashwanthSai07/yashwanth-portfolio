const DEFAULT_TITLE = 'Surisetty Yashwanth Sai | AI & Full-Stack Developer';
const DEFAULT_DESCRIPTION =
  'Portfolio of Surisetty Yashwanth Sai — B.Tech CSE (AI & ML) student focused on AI engineering, backend systems, and full-stack development. Explore CivicAI, FinSight AI, ResQ-AI, and internship-ready software work.';

function setMetaContent(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) {
    el.setAttribute('content', value);
  }
}

export function applyPageMeta({ title, description, canonicalPath } = {}) {
  const nextTitle = title || DEFAULT_TITLE;
  const nextDescription = description || DEFAULT_DESCRIPTION;

  document.title = nextTitle;
  setMetaContent('meta[name="description"]', nextDescription);
  setMetaContent('meta[property="og:title"]', nextTitle);
  setMetaContent('meta[property="og:description"]', nextDescription);
  setMetaContent('meta[name="twitter:title"]', nextTitle);
  setMetaContent('meta[name="twitter:description"]', nextDescription);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', canonicalPath || '/');
  }
}
