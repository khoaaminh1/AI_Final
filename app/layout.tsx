import type { Metadata } from 'next';
import { Space_Grotesk, Manrope } from 'next/font/google';
import './globals.css';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

const bodyFont = Manrope({ subsets: ['latin'] });
const displayFont = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'SkinAI — Interactive Skin Detection',
  description:
    'Interactive skin detection experience with clean 3D storytelling, concise clinical insights, and auth-ready foundation.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${bodyFont.className} ${displayFont.variable} antialiased`}>
        <Header />
        <main className="page-shell pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
