import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import PageTransitionWrapper from './components/PageTransitionWrapper'; // Keep this import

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
  title: 'Neuro-Vision 2026 | Scientific Vision Board',
  description: 'Program your Reticular Activating System with emotion-triggered imagery for 2026.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={playfair.variable}>
      {/* Retain the dark theme class */}
      <body className={`${inter.className} bg-obsidian`}> 
        {/* Removed: <AudioPlayer /> */}
        {/* Keep the Wrapper for the page loading animation */}
        <PageTransitionWrapper>
          {children}
        </PageTransitionWrapper>
      </body>
    </html>
  );
}