import type { Metadata } from 'next';
import { Inclusive_Sans } from 'next/font/google';
import './globals.css';

const inclusiveSans = Inclusive_Sans({
  variable: '--font-inclusive-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Twistick',
  description:
    'Live sticker vending for your event. No screens, just pure nostalgia.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inclusiveSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
