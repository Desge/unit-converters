import { LOCALES, ALL_PAIRS } from '@/lib/conversions';
import { BLOG_ARTICLES, getBlogArticleLocales } from '@/lib/blog-data';
import { isIndexablePair } from '@/lib/index-policy';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const DOMAIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://unit.toolconv.com';
const LEGAL_PAGES = ['privacy', 'terms', 'about', 'contact'];

// Split into 3 sitemaps: home/legal, conversions, blog
// Next.js generates /sitemap/0.xml, /sitemap/1.xml, /sitemap/2.xml
export function generateSitemaps() {
  return [{ id: 0 }, { id: 1 }, { id: 2 }];
}

export default async function sitemap(props: { id: number }): Promise<MetadataRoute.Sitemap> {
  const id = props.id;

  if (id === 0) {
    // Home + Legal + Blog index
    const entries: MetadataRoute.Sitemap = [];
    for (const locale of LOCALES) {
      entries.push({
        url: `${DOMAIN}/${locale}/`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1.0,
        alternates: {
          languages: Object.fromEntries(LOCALES.map(l => [l, `${DOMAIN}/${l}/`])),
        },
      });
      for (const page of LEGAL_PAGES) {
        entries.push({
          url: `${DOMAIN}/${locale}/${page}/`,
          lastModified: new Date(),
          changeFrequency: 'monthly',
          priority: 0.5,
          alternates: {
            languages: Object.fromEntries(LOCALES.map(l => [l, `${DOMAIN}/${l}/${page}/`])),
          },
        });
      }
      entries.push({
        url: `${DOMAIN}/${locale}/blog/`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(LOCALES.map(l => [l, `${DOMAIN}/${l}/blog/`])),
        },
      });
    }
    return entries;
  }

  if (id === 1) {
    // Indexable conversion pages only. Long-tail generated pages remain accessible
    // with noindex metadata, but are excluded from sitemap to avoid thin-page floods.
    const entries: MetadataRoute.Sitemap = [];
    for (const locale of LOCALES) {
      for (const pair of ALL_PAIRS.filter(isIndexablePair)) {
        entries.push({
          url: `${DOMAIN}/${locale}/convert/${pair.slug}/`,
          lastModified: new Date(),
          changeFrequency: 'weekly',
          priority: 0.8,
          alternates: {
            languages: Object.fromEntries(LOCALES.map(l => [l, `${DOMAIN}/${l}/convert/${pair.slug}/`])),
          },
        });
      }
    }
    return entries;
  }

  if (id === 2) {
    // Blog articles. Only localized article bodies are submitted for indexing;
    // untranslated locale pages stay accessible with English fallback content.
    const entries: MetadataRoute.Sitemap = [];
    for (const post of BLOG_ARTICLES) {
      const postLocales = getBlogArticleLocales(post);
      for (const locale of postLocales) {
        entries.push({
          url: `${DOMAIN}/${locale}/blog/${post.slug}/`,
          lastModified: new Date(post.date),
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: {
            languages: Object.fromEntries(postLocales.map(l => [l, `${DOMAIN}/${l}/blog/${post.slug}/`])),
          },
        });
      }
    }
    return entries;
  }

  return [];
}
