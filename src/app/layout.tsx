import type { Metadata } from 'next';
import { Noto_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StoreProvider } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700', '800'],
});

const notoSans = Noto_Sans({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-noto-sans',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: `${BRAND.name} | Ус цэвэршүүлэгч ба ус халаагч — ${BRAND.domain}`,
  description: BRAND.description,
  icons: {
    icon: BRAND.faviconUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${plusJakarta.variable} ${notoSans.variable}`}>
      <body className="min-h-screen antialiased">
        <StoreProvider>
          <SiteHeader />
          <div className="min-h-[70vh]">{children}</div>
          <SiteFooter />
          <CartCheckoutDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
