import { LOCALES } from '@/lib/conversions';
import { generateHomeMeta } from '@/lib/seo';
import type { Locale } from '@/lib/conversions';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return generateHomeMeta(locale as Locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = LOCALES.includes(locale as Locale) ? locale : 'en';

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#7c3aed" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://open.er-api.com" />
        <link rel="dns-prefetch" href="https://open.er-api.com" />
        {/* Language redirect — check shared cookie before paint */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(){var m=document.cookie.match('(^|;)\\s*toolconv_lang\\s*=\\s*([^;]+)');if(m){var L=m[2],p=window.location.pathname.split('/'),u=p[1],v=['en','zh','ja','ko','es','pt','fr','de','ru','ar','hi','it'];if(v.includes(L)&&L!==u){p[1]=L;window.location.replace(p.join('/')+window.location.search)}}})()`,
        }} />
        {/* Theme init — inline script to prevent FOUC */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
        }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header locale={locale as Locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale as Locale} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
