// ============================================================
// Cloudflare Pages 边缘语言路由 Worker（配合 _routes.json 仅拦截根路径 /）
// 优先级：toolconv_lang Cookie > 旧版 locale Cookie > Accept-Language > en
// 其余所有静态资源与 SEO 文件直走 Cloudflare Pages 静态层与 _headers
// ============================================================

export const SUPPORTED_LOCALES = [
  'en',
  'zh',
  'ja',
  'ko',
  'es',
  'pt',
  'fr',
  'de',
  'ru',
  'ar',
  'hi',
  'it',
];

const SUPPORTED_SET = new Set(SUPPORTED_LOCALES);

/**
 * 从请求头中检测用户首选语言。
 */
export function detectLocale(request) {
  const cookieHeader = request.headers.get('Cookie') || '';

  // 1. 优先读取跨子域共享 Cookie（与 LanguageSwitcher / layout 一致）
  const sharedMatch = cookieHeader.match(/(?:^|;\s*)toolconv_lang=([a-z]{2})(?:;|$)/i);
  if (sharedMatch) {
    const lang = sharedMatch[1].toLowerCase();
    if (SUPPORTED_SET.has(lang)) return lang;
  }

  // 2. 兼容旧版 locale Cookie
  const legacyMatch = cookieHeader.match(/(?:^|;\s*)locale=([a-z]{2})(?:;|$)/i);
  if (legacyMatch) {
    const lang = legacyMatch[1].toLowerCase();
    if (SUPPORTED_SET.has(lang)) return lang;
  }

  // 3. 按 q 权重降序解析 Accept-Language
  const acceptLang = request.headers.get('Accept-Language') || '';
  const candidates = acceptLang
    .split(',')
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(';');
      const base = (tag || '').trim().split('-')[0].toLowerCase();
      let q = 1;
      for (const param of params) {
        const [k, v] = param.trim().split('=');
        if (k === 'q' && v !== undefined) {
          const parsed = Number.parseFloat(v);
          if (!Number.isNaN(parsed)) q = parsed;
        }
      }
      return { base, q, index };
    })
    .filter((item) => item.q > 0 && SUPPORTED_SET.has(item.base))
    .sort((a, b) => b.q - a.q || a.index - b.index);

  if (candidates.length > 0) {
    return candidates[0].base;
  }

  return 'en';
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 仅拦截根路径 /，其余路径（robots.txt、sitemap*、ads.txt、12 语言子路径等）直接放行
    if (url.pathname === '/' || url.pathname === '') {
      const locale = detectLocale(request);
      const target = new URL(`/${locale}/${url.search}`, url.origin);
      return new Response(null, {
        status: 302,
        headers: {
          Location: target.toString(),
          'Cache-Control': 'no-store',
          Vary: 'Accept-Language, Cookie',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
