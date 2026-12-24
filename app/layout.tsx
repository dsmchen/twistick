import type { Metadata } from 'next';
import { Fredoka } from 'next/font/google';
import { Inclusive_Sans } from 'next/font/google';
import './globals.css';
import { getTwistickMetadata } from '@/lib/actions';

const fredoka = Fredoka({
  variable: '--font-fredoka',
  subsets: ['latin'],
});
const inclusiveSans = Inclusive_Sans({
  variable: '--font-inclusive-sans',
  subsets: ['latin'],
});

const metadataContent = await getTwistickMetadata();

export const metadata: Metadata = {
  title: metadataContent?.title,
  description: metadataContent?.description,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inclusiveSans.variable} ${fredoka.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
