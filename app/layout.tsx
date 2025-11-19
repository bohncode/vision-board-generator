import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import PageTransitionWrapper from './components/PageTransitionWrapper';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  // ⬅️ UPDATED SITE TITLE
  title: 'Vision Board Generator', 
  description: 'Program your Reticular Activating System with emotion-triggered imagery for 2026.',
  icons: {
    // ⬅️ ADDED FAVICON METADATA
    icon: '/favicon.ico', 
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={playfair.variable}>
      <body className={`${inter.className} bg-obsidian`}>
        {/* Wrapper for the page loading animation */}
        <PageTransitionWrapper>
          {children}
        </PageTransitionWrapper>
      </body>
    </html>
  );
}