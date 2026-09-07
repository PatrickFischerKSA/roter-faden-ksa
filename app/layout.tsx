import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://der-rote-faden-ksa.patrickoliverfischer.chatgpt.site';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Der rote Faden | Kantonsschule Ausserschwyz',
  description: 'Eine visuelle Reise von der ersten Idee bis zur fertigen Maturaarbeit.',
  openGraph: {
    title: 'Der rote Faden',
    description: 'Von der Idee zur fertigen Arbeit.',
    images: [`${basePath}/og.png`],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Der rote Faden',
    description: 'Von der Idee zur fertigen Arbeit.',
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
