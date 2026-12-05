import { useEffect } from 'react';
export function SEO({ title, description, path = '/', schema }) {
  useEffect(() => {
    document.title = `${title} | Kedarfly`;
    const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute('content', value);
    setMeta('meta[name="description"]', description); setMeta('meta[property="og:title"]', `${title} | Kedarfly`); setMeta('meta[property="og:description"]', description); setMeta('meta[property="og:url"]', `https://kedarfly.example${path}`); setMeta('meta[name="twitter:title"]', `${title} | Kedarfly`); setMeta('meta[name="twitter:description"]', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://kedarfly.example${path}`);
    const node = document.getElementById('page-schema'); if (node) node.textContent = JSON.stringify(schema || {});
  }, [title, description, path, schema]);
  return null;
}
