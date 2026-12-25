import { PageActions } from '@/components/library/LibraryControls';
import { socialImage } from '@/lib/seo/social';
import type { Metadata } from 'next';
import '@/styles/globals.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { EcosystemBar } from '@/components/ecosystem/EcosystemBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ConsentProvider } from '@/components/consent/ConsentProvider';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationSchema, websiteSchema } from '@/lib/schema/jsonld';
import { SITE } from '@/lib/site';

const image = socialImage('/', SITE.tagline);
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    locale: 'en_US',
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [image],
  },
  category: 'Agriculture',
  formatDetection: { telephone: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <ConsentProvider>
          <JsonLd data={[organizationSchema(), websiteSchema()]} />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          {/* Global HELPERG ecosystem layer. Mounted once here so it appears
              on every public route; never add it per page. */}
          <EcosystemBar />
          <SiteHeader />
          <PageActions />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </ConsentProvider>
      </body>
    </html>
  );
}
