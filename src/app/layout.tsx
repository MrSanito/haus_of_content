import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Haus of Content | Influencer marketing agency',
  description:
    'Influencer marketing and creator campaign execution for beauty, skincare, lifestyle and Gen Z brands.',
  openGraph: {
    title: 'Haus of Content | Influencer marketing agency',
    description:
      'Influencer marketing and creator campaign execution for beauty, skincare, lifestyle and Gen Z brands.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className={poppins.variable}>
      <body className="font-sans antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
