import '~/styles/globals.css';
import { type Metadata, type Viewport } from 'next';
import { Geist, Heebo, Inter, Montserrat } from 'next/font/google';
import { cn } from '~/lib/utils';
import { ScrollRevealDirection } from './components/ScrollRevealDirection';
import SiteFooter from './components/SiteFooter';
import Topbar from './components/Topbar';
import { allowIndexing, canonicalUrl } from './siteConfig';

const title =
  'Custom Carpentry & Fine Finish Carpentry in Sarasota & Manatee County, FL';
const description =
  'Custom fireplace walls, wood accent walls, architectural ceilings, lanai ceilings, trim and new cabinet installation by Gold Lion Painting Inc. Free in-home estimate. Call (941) 462-5894.';
const ogImage =
  '/carpentry/custom-carpentry-wood-slat-ceiling-media-wall-sarasota.webp';

// No metadataBase: on Vercel, Next.js resolves the Open Graph image against
// the deployment URL, where `/carpentry/*` actually exists.
export const metadata: Metadata = {
  title: {
    default: `${title} | Gold Lion Painting Inc`,
    template: '%s | Gold Lion Painting Inc',
  },
  description,
  keywords: [
    'custom carpentry Sarasota',
    'fine finish carpentry Bradenton',
    'fireplace media wall Lakewood Ranch',
    'wood accent wall Sarasota',
    'wood ceiling installation Siesta Key',
    'lanai wood ceiling Anna Maria',
    'baseboard and crown molding installation',
    'kitchen cabinet installation Sarasota',
    'Gold Lion Painting Inc',
  ],
  openGraph: {
    title,
    description,
    siteName: 'Gold Lion Painting Inc',
    type: 'website',
    url: canonicalUrl,
    images: [
      {
        url: ogImage,
        width: 1000,
        height: 750,
        alt: 'Custom wood slat ceiling and media wall by Gold Lion Painting Inc',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: allowIndexing,
    follow: allowIndexing,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0c0d0e',
};

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const heebo = Heebo({
  subsets: ['latin'],
  variable: '--font-heebo',
  weight: ['700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['600', '700', '800'],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        heebo.variable,
        inter.variable,
        montserrat.variable,
        'font-sans',
        geist.variable
      )}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#e4ad42] focus:px-4 focus:py-2 focus:font-bold focus:text-[#0c0d0e]"
        >
          Skip to content
        </a>
        <Topbar />
        {children}
        <SiteFooter />
        <ScrollRevealDirection />
      </body>
    </html>
  );
}
