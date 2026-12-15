import { CATEGORIES } from '@/lib/conversions';
import type { Locale } from '@/lib/conversions';
import { SITE } from '@/lib/seo';
import { FooterSection } from '@/components/FriendlyLinks';

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
          {CATEGORIES.map(c => (
            <div key={c.key}>
              <h4 className="font-semibold text-sm mb-3">{c.icon} {c.name[locale] || c.name.en}</h4>
              <ul className="space-y-1.5">
                {c.units.slice(0, 4).map((u, i) => {
                  const next = c.units[(i + 1) % c.units.length];
                  return (
                    <li key={u.key}>
                      <a
                        href={`/${locale}/convert/${u.key}-to-${next.key}/`}
                        className="text-xs text-[var(--text-tertiary)] hover:text-brand-500 transition-colors"
                      >
                        {u.name[locale] || u.name.en} → {next.name[locale] || next.name.en}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Cross-site friendly links + Legal links + Copyright */}
        <div className="mt-10 pt-8 border-t border-[var(--border-color)]">
          <FooterSection
            locale={locale}
            currentSite="unit"
            siteName="UnitConvert"
            variant="card"
            themeMode="css-var"
            showBlog
          />
        </div>
      </div>
    </footer>
  );
}

