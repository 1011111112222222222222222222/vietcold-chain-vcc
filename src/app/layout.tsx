import type { Metadata } from 'next';
import { Inter, Playfair_Display, Montserrat } from 'next/font/google';
const playfair = Playfair_Display({ subsets: ['latin', 'vietnamese'], variable: '--font-playfair' });
const montserrat = Montserrat({ subsets: ['latin', 'vietnamese'], variable: '--font-montserrat' });
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomBar } from '@/components/layout/MobileBottomBar';
import { RfqDrawer } from '@/components/rfq/RfqDrawer';

const inter = Inter({ 
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vietcoldchain.vn'),
  title: 'Vietcold Chain (VCC) | Nông Sản Sấy Thăng Hoa & Chuỗi Cung Ứng Lạnh Xuất Khẩu',
  description: 'Vietcold Chain (VCC) - Đơn vị sản xuất sầu riêng, xoài, thanh long, sữa chua sấy thăng hoa xuất khẩu đạt chuẩn FDA, HACCP, ISO 22000, Halal và hệ thống kho lạnh công nghiệp 15.000m² tại TP.HCM.',
  keywords: [
    'sấy thăng hoa',
    'freeze dried durian',
    'freeze dried mango',
    'sầu riêng sấy thăng hoa',
    'kho lạnh công nghiệp',
    'cold chain vietnam',
    'vietcold chain',
    'vcc',
    'haccp',
    'fda',
    'iso 22000'
  ],
  authors: [{ name: 'Vietcold Chain (VCC)' }],
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://vietcoldchain.vn',
    siteName: 'Vietcold Chain (VCC)',
    title: 'Vietcold Chain (VCC) | Freeze-Dried Produce & Cold Chain Infrastructure',
    description: 'Chế biến sâu nông sản sấy thăng hoa xuất khẩu và hạ tầng kho lạnh công nghiệp tiêu chuẩn quốc tế.',
    images: [
      {
        url: '/assets/images/hero/hero_home_desktop.webp',
        width: 1200,
        height: 630,
        alt: 'Vietcold Chain Facility',
      },
    ],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Vietcold Chain (VCC)',
    url: 'https://vietcoldchain.vn',
    logo: 'https://vietcoldchain.vn/assets/images/branding/logo_vcc_header.webp',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+84-968-508-816',
      contactType: 'sales',
      areaServed: ['VN', 'US', 'EU', 'JP', 'ME'],
      availableLanguage: ['Vietnamese', 'English'],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nhà Bè',
      addressRegion: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
      streetAddress: 'Khu Công Nghiệp Hiệp Phước',
    },
  };

  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable} ${montserrat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-vcc-slate-900 antialiased overflow-x-clip">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <RfqDrawer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
