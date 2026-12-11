import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StoreProvider } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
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
    <html lang="mn" className={manrope.variable}>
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
