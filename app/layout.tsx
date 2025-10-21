import type { Metadata } from 'next';
import { Urbanist, Raleway, M_PLUS_1 } from 'next/font/google';
import './globals.css';

const urbanist = Urbanist({
  variable: '--font-urbanist',
  subsets: ['latin'],
});

const raleway = Raleway({
  variable: '--font-raleway',
  subsets: ['latin'],
});

const m_plus_1 = M_PLUS_1({
  variable: '--font-m_plus_1',
  weight: '400',
});

export const metadata: Metadata = {
  title: 'Akiso',
  description: "Akiso's personal website",
  openGraph: {
    title: 'Black Reaper 黒い死神, One-Eyed King 隻眼の王 - Akiso',
    description:
      'Akiso is the first known artificial one-eyed ghoul. His unique half ghoul state is what later inspires the idea of the Quinx. After joining Anteiku as a part-time waiter, he learns how to live as a ghoul and eventually becomes known as Eyepatch.',
    images: ['/OgImage.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${urbanist.variable} ${raleway.variable} ${m_plus_1.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
