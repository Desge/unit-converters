import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// 显式保留的核心搜索引擎与合规搜索型 AI 爬虫
const ALLOWED_BOTS = [
  'Googlebot',
  'Google-InspectionTool',
  'Mediapartners-Google',
  'AdsBot-Google',
  'Bingbot',
  'Applebot',
  'DuckDuckBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
];

// 显式屏蔽的高消耗、无头抓取、模型训练与 SEO 外链爬虫
const DISALLOWED_BOTS = [
  'meta-webindexer',
  'meta-externalagent',
  'meta-externalfetcher',
  'Bytespider',
  'CCBot',
  'ClaudeBot',
  'anthropic-ai',
  'GPTBot',
  'Google-Extended',
  'Amazonbot',
  'PetalBot',
  'AhrefsBot',
  'SemrushBot',
  'MJ12bot',
  'DotBot',
  'BLEXBot',
  'DataForSeoBot',
  'Barkrowler',
  'SeznamBot',
  'Sogou',
  'YisouSpider',
  'Scrapy',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ALLOWED_BOTS,
        allow: '/',
      },
      {
        userAgent: DISALLOWED_BOTS,
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://unit.toolconv.com/sitemap.xml',
  };
}
