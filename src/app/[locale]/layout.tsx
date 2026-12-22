import { PageTopAds, PageBottomAds } from "@/components/ads/PageAds";
import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Cinzel } from "next/font/google";
import { hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { THEME_INITIALIZER, THEME_SETTINGS } from "@/lib/theme-initializer";
import { JsonLd, SiteFooter, SiteHeader } from "@/components/site";
import { getSiteNavigation } from "@/lib/content";
import { routing, type Locale } from "@/i18n/routing";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Cinzel({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-display" });

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CID = process.env.NEXT_PUBLIC_CLARITY_ID;
const AD_KEY = process.env.NEXT_PUBLIC_AD_NATIVE_BANNER;
const AD_URL = process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://predictivevictorydynamics.wiki";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const image = `${siteUrl}/images/hero.webp`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: "Predictive Victory Dynamics Wiki", template: "%s" },
    description: "Fan wiki for the Genshin Impact Predictive Victory Dynamics event — daily predictions, round schedule, rewards, scoring and betting strategy.",
    openGraph: { type: "website", locale, url: siteUrl, siteName: "Predictive Victory Dynamics Wiki", images: [{ url: image }] },
    twitter: { card: "summary_large_image", images: [image] },
    icons: { icon: [{ url: "/favicon.ico" }, { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }], apple: "/apple-touch-icon.png" },
    manifest: "/manifest.json",
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Predictive Victory Dynamics Wiki",
    url: siteUrl,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    image: `${siteUrl}/images/hero.webp`,
  };

  return (
    <html lang={locale} className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script id="site-theme-initializer" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: THEME_INITIALIZER }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider {...THEME_SETTINGS} scriptProps={{ type: "text/plain" }}>
          <NextIntlClientProvider messages={messages}>
            <JsonLd data={organization} />
            <SiteHeader locale={locale} />
            {AD_KEY && AD_URL && <><div id={`container-${AD_KEY}`} aria-label="advertisement-native" className="mx-auto my-6 max-w-2xl px-4" /><Script id="site-native" src={AD_URL} strategy="afterInteractive" data-cfasync="false" /></>}
            <PageTopAds />
            {children}
            <PageBottomAds />
            <SiteFooter locale={locale} navGroups={await getSiteNavigation(locale as Locale)} />
          </NextIntlClientProvider>
        </ThemeProvider>
      
      {GA_ID && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" /><Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script></>}
      {CID && <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CID}");`}</Script>}
    </body>
    </html>
  );
}
