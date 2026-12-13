import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteAnalytics } from '@/components/site/SiteAnalytics';
import { SiteShell } from '@/components/site/SiteShell';
import { assetPath, siteUrl } from '@/lib/navigation';
import { hasListFilters, iconsPendingKey } from '@/lib/icon-filters';
import { drawerPropertiesScript } from '@/lib/drawer-properties';
import { themeScript } from '@/lib/theme';
import { allo, alloObliques, paperMono } from '@/app/fonts';
import '@/site.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'FYIcons — 16×16px icons', template: '%s — FYIcons' },
  description:
    'Small icons for your apps. Download SVGs, use typed React components, or add editable icons with shadcn.',
  icons: { icon: assetPath('/favicon.svg') },
  openGraph: {
    type: 'website',
    siteName: 'FYIcons',
    images: [
      {
        url: assetPath('/og-image.png'),
        width: 1200,
        height: 630,
        alt: 'FYIcons logo with a smiling box of colorful shapes',
      },
      {
        url: assetPath('/og-image-square.png'),
        width: 1200,
        height: 1200,
        alt: 'FYIcons logo with a smiling box of colorful shapes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: assetPath('/twitter-image.png'),
        alt: 'FYIcons logo with a smiling box of colorful shapes',
      },
    ],
  },
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f5f5f5',
};

// A link to filtered icons must not flash the unfiltered prerendered icons.
// It runs in the head, which client navigation never renders again.
const pendingScript = `if(location.pathname.replace(/\\/$/,'')===${JSON.stringify(assetPath('/icons'))}&&(${hasListFilters.toString()})(location.search))document.documentElement.dataset.${iconsPendingKey}=''`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${allo.variable} ${alloObliques.className} ${paperMono.variable}`}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `${themeScript};${pendingScript};${drawerPropertiesScript}`,
          }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        {process.env.VERCEL_ENV === 'production' && <SiteAnalytics />}
      </body>
    </html>
  );
}
