import { LOCALES, ALL_PAIRS, findPair, CATEGORIES } from '@/lib/conversions';
import type { Locale } from '@/lib/conversions';
import { generateConverterMeta, generateWebAppSchema, generateBreadcrumbSchema, generateFAQSchema, generateHowToSchema } from '@/lib/seo';
import { t } from '@/lib/i18n';
import dynamic from 'next/dynamic';

const ConverterTool = dynamic(() => import('@/components/ConverterTool'), {
  loading: () => (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="card p-6 animate-pulse space-y-4">
        <div className="h-10 bg-[var(--bg-tertiary)] rounded-lg w-1/3" />
        <div className="h-12 bg-[var(--bg-tertiary)] rounded-lg" />
        <div className="h-20 bg-[var(--bg-tertiary)] rounded-lg" />
      </div>
    </div>
  ),
});

const howToDesc = Object.fromEntries(LOCALES.map((locale) => [
  locale,
  'Use the converter to change a value from {from} to {to} instantly in your browser.',
])) as Record<Locale, string>;

const howToStep1 = Object.fromEntries(LOCALES.map((locale) => [
  locale,
  'Enter the {from} value you want to convert.',
])) as Record<Locale, string>;

const howToStep2 = Object.fromEntries(LOCALES.map((locale) => [
  locale,
  'Confirm the source unit is {from} and the target unit is {to}.',
])) as Record<Locale, string>;

const howToStep3 = Object.fromEntries(LOCALES.map((locale) => [
  locale,
  'Read the converted {to} result and copy it if needed.',
])) as Record<Locale, string>;

export function generateStaticParams() {
  const params: { locale: string; slugs: string[] }[] = [];
  for (const locale of LOCALES) {
    for (const pair of ALL_PAIRS) {
      params.push({ locale, slugs: [pair.slug] });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: { locale: string; slugs: string[] } }) {
  const slug = params.slugs[0];
  const pair = findPair(slug);
  if (!pair) return {};
  return generateConverterMeta(pair, params.locale as Locale);
}

export default function ConverterPage({ params }: { params: { locale: string; slugs: string[] } }) {
  const locale = params.locale as Locale;
  const slug = params.slugs[0];
  const pair = findPair(slug);
  const category = CATEGORIES.find(c => c.key === pair?.categoryKey);

  if (!pair || !category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">
          {locale === 'zh' ? '未找到换算' : 'Conversion Not Found'}
        </h1>
        <p className="text-[var(--text-secondary)]">
          {locale === 'zh' ? '请检查网址是否正确' : 'Please check the URL and try again.'}
        </p>
      </div>
    );
  }

  const fromName = pair.from.name[locale] || pair.from.name.en;
  const toName = pair.to.name[locale] || pair.to.name.en;
  const catName = category.name[locale] || category.name.en;

  return (
    <>
      {/* SEO Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebAppSchema(pair, locale)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(pair, locale)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(pair, locale)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateHowToSchema(
        `${fromName} → ${toName} ${t('onlineConverter', locale)}`,
        howToDesc[locale].replace('{from}', fromName).replace('{to}', toName),
        [
          { name: t('enterValue', locale), text: howToStep1[locale].replace('{from}', fromName) },
          { name: t('from', locale) + ' / ' + t('to', locale), text: howToStep2[locale].replace('{from}', fromName).replace('{to}', toName) },
          { name: t('result', locale), text: howToStep3[locale].replace('{to}', toName) },
        ]
      )) }} />

      {/* Breadcrumb */}
      <div className="max-w-3xl mx-auto px-4 pt-6">
        <nav className="flex items-center gap-2 text-sm text-[var(--text-tertiary)]" aria-label="Breadcrumb">
          <a href={`/${locale}/`} className="hover:text-brand-500 transition-colors">{t('home', locale)}</a>
          <span>/</span>
          <a href={`/${locale}/#${pair.categoryKey}`} className="hover:text-brand-500 transition-colors">{catName}</a>
          <span>/</span>
          <span className="text-[var(--text-primary)] font-medium truncate max-w-[200px]">{fromName} → {toName}</span>
        </nav>
      </div>

      {/* H1 */}
      <div className="max-w-3xl mx-auto px-4 pt-6 pb-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-center">
          {fromName} <span className="text-brand-500">to</span> {toName}
          <span className="block text-lg font-normal text-[var(--text-tertiary)] mt-1">
            {t('onlineConverter', locale)}
          </span>
        </h1>
      </div>

      {/* Converter Tool */}
      <ConverterTool pair={pair} locale={locale} />

      {/* Related Conversions */}
      <div className="max-w-3xl mx-auto px-4 pb-16 space-y-8">
        {/* FAQ Section - Visible HTML matching JSON-LD */}
        <div className="card p-6">
          <h2 className="font-semibold text-lg mb-4">{t('faqTitle', locale)}</h2>
          <div className="space-y-4">
            <div className="border-b border-[var(--border-color)] pb-4">
              <h3 className="font-medium text-[var(--text-primary)] mb-2">
                {locale === 'zh' ? `如何将${fromName}换算为${toName}？` :
                 locale === 'ja' ? `${fromName}を${toName}に変換するには？` :
                 locale === 'ko' ? `${fromName}을(를) ${toName}(으)로 변환하려면?` :
                 locale === 'es' ? `¿Cómo convertir ${fromName} a ${toName}?` :
                 locale === 'pt' ? `Como converter ${fromName} para ${toName}?` :
                 `How do you convert ${fromName} to ${toName}?`}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {locale === 'zh' ? `将${fromName}（${pair.from.symbol}）换算为${toName}（${pair.to.symbol}），使用公式：${pair.formula}。在上方的换算器中输入数值即可获得即时结果。` :
                 locale === 'ja' ? `${fromName}（${pair.from.symbol}）を${toName}（${pair.to.symbol}）に変換するには、公式：${pair.formula} を使います。上記の変換ツールに値を入力すれば即座に結果が得られます。` :
                 locale === 'ko' ? `${fromName}(${pair.from.symbol})을(를) ${toName}(${pair.to.symbol})으로 변환하려면 공식: ${pair.formula}을(를) 사용하세요. 위 변환기에 값을 입력하면 즉시 결과를 얻을 수 있습니다.` :
                 locale === 'es' ? `Para convertir ${fromName} (${pair.from.symbol}) a ${toName} (${pair.to.symbol}), usa la fórmula: ${pair.formula}. Ingresa tu valor en el conversor de arriba para obtener resultados instantáneos.` :
                 locale === 'pt' ? `Para converter ${fromName} (${pair.from.symbol}) para ${toName} (${pair.to.symbol}), use a fórmula: ${pair.formula}. Digite seu valor no conversor acima para obter resultados instantâneos.` :
                 `To convert ${fromName} (${pair.from.symbol}) to ${toName} (${pair.to.symbol}), use the formula: ${pair.formula}. Enter your value in the converter above to get instant results.`}
              </p>
            </div>
            <div className="pb-2">
              <h3 className="font-medium text-[var(--text-primary)] mb-2">
                {locale === 'zh' ? `1${fromName}等于多少${toName}？` :
                 locale === 'ja' ? `1${fromName}は${toName}でいくらですか？` :
                 locale === 'ko' ? `1 ${fromName}은(는) ${toName}으로 얼마인가요?` :
                 locale === 'es' ? `¿Cuánto es 1 ${fromName} en ${toName}?` :
                 locale === 'pt' ? `Quanto é 1 ${fromName} em ${toName}?` :
                 `What is 1 ${fromName} in ${toName}?`}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {locale === 'zh' ? `使用本页的免费换算器 — 只需输入 1，即可立即看到精确的${toName}换算结果。` :
                 locale === 'ja' ? `このページの無料変換ツールを使って — 1と入力するだけで、正確な${toName}の値が即座に表示されます。` :
                 locale === 'ko' ? `이 페이지의 무료 변환기를 사용하세요 — 1을 입력하면 정확한 ${toName} 값이 즉시 표시됩니다.` :
                 locale === 'es' ? `Usa el conversor gratuito de esta página — simplemente escribe 1 y verás el equivalente exacto en ${toName} al instante.` :
                 locale === 'pt' ? `Use o conversor gratuito desta página — basta digitar 1 e ver o equivalente exato em ${toName} instantaneamente.` :
                 `Use the free converter on this page — just type 1 and see the exact ${toName} equivalent instantly.`}
              </p>
            </div>
          </div>
        </div>

        {/* More Conversions */}
        <div className="card p-6">
          <h2 className="font-semibold text-lg mb-4">
            {t('more', locale)} {catName} {t('conversions', locale)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {ALL_PAIRS
              .filter(p => p.categoryKey === pair.categoryKey && p.slug !== pair.slug)
              .slice(0, 24)
              .map(p => (
                <a
                  key={p.slug}
                  href={`/${locale}/convert/${p.slug}/`}
                  className="text-sm px-3 py-1.5 bg-[var(--bg-tertiary)] hover:bg-brand-100 dark:hover:bg-brand-900/20 rounded-lg hover:text-brand-600 dark:hover:text-brand-400 transition-all"
                >
                  {(p.from.name[locale] || p.from.name.en)} → {(p.to.name[locale] || p.to.name.en)}
                </a>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}
