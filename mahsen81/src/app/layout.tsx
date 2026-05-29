import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'mahsen81 — Engineering Digital Futures',
  description: 'Premium programming & software solutions. Innovative code, scalable architecture, and cutting-edge engineering.',
  keywords: ['mahsen81', 'software development', 'programming', 'Next.js', 'TypeScript', 'web development'],
  openGraph: {
    title: 'mahsen81 — Engineering Digital Futures',
    description: 'Premium programming & software solutions.',
    url: 'https://mahsen81.ir',
    siteName: 'mahsen81',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-bg antialiased">{children}</body>
    </html>
  );
}
