import '@fontsource/anton/400.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/700.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/700.css';
import 'remixicon/fonts/remixicon.css';
import './globals.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/data/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Football Nostalgia', template: '%s | Football Nostalgia' },
  description: site.description,
  authors: [{ name: 'Bullasoft Pty' }],
  icons: { icon: '/brand/fn-logo-2.png' },
  openGraph: {
    siteName: site.name,
    type: 'website',
    images: ['/brand/fn-logo-2.png'],
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
