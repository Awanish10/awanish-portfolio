import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://awanish-portfolio-tau.vercel.app'),
  title: 'Awanish Mishra — From one query to thousands of candidates',
  description:
    'A scroll-driven story of Awanish Mishra, Node.js Full Stack Developer from Noida — from JavaScript & MySQL to 300,000+ candidate exams and AWS serverless systems.',
  keywords: [
    'Awanish Mishra',
    'Node.js Full Stack Developer',
    'AWS Lambda',
    'Cognito',
    'GitHub Actions',
    'TypeScript',
    'MySQL',
    'Noida',
  ],
  authors: [{ name: 'Awanish Mishra' }],
  openGraph: {
    title: 'Awanish Mishra — From one query to thousands of candidates',
    description:
      'Every exam has a moment when thousands of people click Start. I build what happens next.',
    url: 'https://awanish-portfolio-tau.vercel.app',
    siteName: 'Awanish Mishra',
    images: [
      {
        url: '/profile.jpg',
        width: 460,
        height: 460,
        alt: 'Awanish Mishra — Node.js Full Stack Developer',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Awanish Mishra — From one query to thousands of candidates',
    description:
      'Every exam has a moment when thousands of people click Start. I build what happens next.',
    images: ['/profile.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b1120',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-[#0b1120] text-[#edf2f7] selection:bg-amber-400/25 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
