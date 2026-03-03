import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';
import ThemeProvider from '@/components/ThemeProvider';
import ScrollReveal from '@/components/ScrollReveal';
import { LanguageProvider } from '@/components/LanguageContext';
import { cookies } from 'next/headers';
import { GoogleAnalytics } from '@next/third-parties/google';
import { CartProvider } from '@/components/CartContext';
import { UserProvider } from '@/components/UserContext';

// Fix #1 — Self-hosted fonts via next/font (eliminates render-blocking @import)
// Next.js downloads fonts at build time, serves from same origin, adds <link rel="preload">
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-jakarta',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-dm',
});

export const metadata: Metadata = {
  title: {
    default: 'GDI FutureWorks — IT Courses That Get You Hired',
    template: '%s | GDI FutureWorks',
  },
  description: 'Live online IT courses led by industry professionals. Learn data analytics, Python, AI, and more. Build real projects. Start your tech career faster.',
  keywords: ['IT courses', 'data analytics', 'Python', 'AI', 'online learning', 'tech career', 'Indonesia', 'Southeast Asia'],
  authors: [{ name: 'Global Digital Informasi' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gdiconsult.shop',
    siteName: 'GDI FutureWorks',
    title: 'GDI FutureWorks — IT Courses That Get You Hired',
    description: 'Live online IT courses led by industry professionals. Build real projects and join the tech workforce faster. Master Data Analytics, Python, UI/UX, and AI.',
    images: [
      {
        url: 'https://gdiconsult.shop/assets/social-card.jpg',
        width: 1200,
        height: 630,
        alt: 'GDI FutureWorks - IT Courses That Get You Hired',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GDI FutureWorks — IT Courses That Get You Hired',
    description: 'Live online IT courses led by industry professionals. Build real projects and join the tech workforce faster.',
    images: ['https://gdiconsult.shop/assets/social-card.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fix #9 — Dynamic lang attribute based on cookie
  const cookieStore = await cookies();
  const langCookie = cookieStore.get('GDI_LANG')?.value;
  const htmlLang = langCookie === 'id' ? 'id' : 'en';

  return (
    <html
      lang={htmlLang}
      suppressHydrationWarning
      // Apply font CSS variables so --font-display and --font-body in globals.css resolve correctly
      className={`${plusJakarta.variable} ${dmSans.variable}`}
    >
      <head>
        {/* Fix #4 — Preconnect to Midtrans so snap.js TCP handshake starts early (only on payment page) */}
        <link rel="preconnect" href="https://app.midtrans.com" />
        <link rel="dns-prefetch" href="https://app.midtrans.com" />
        {/* Midtrans snap.js is loaded per-page on /payment to avoid 689KB on every page */}
        {/* ChunkLoadError recovery — hard reload when a stale JS chunk 404s after a new deploy */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('error', function(e) {
                var msg = (e && e.message) || '';
                var src = (e && e.filename) || '';
                if (
                  (msg.includes('ChunkLoad') || msg.includes('Loading chunk') || msg.includes('Failed to fetch dynamically')) ||
                  (src.includes('/_next/static/chunks/') && e.type === 'error')
                ) {
                  window.location.reload();
                }
              }, true);
              window.addEventListener('unhandledrejection', function(e) {
                var msg = (e && e.reason && e.reason.message) || '';
                if (msg.includes('ChunkLoad') || msg.includes('Loading chunk') || msg.includes('Failed to fetch dynamically')) {
                  window.location.reload();
                }
              });
            `,
          }}
        />
      </head>
      <body>
        <GoogleAnalytics gaId="G-NYF1PK8SWS" />
        <UserProvider>
          <CartProvider>
            <ThemeProvider>
              <LanguageProvider initialLanguage={htmlLang as 'en' | 'id'}>
                <Navbar />
                <main>{children}</main>
                <Footer />
                <BottomNav />
                <ScrollReveal />
              </LanguageProvider>
            </ThemeProvider>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}
