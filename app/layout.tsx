import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const title = 'Communication Without Borders — CEO Knowledge Map';
const description = 'Interaktywna mapa wiedzy CEO: mission, brand, content, leadership i rozwój firmy.';

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? '';
  const isLocal = /^localhost:\d+$/.test(host);
  const isTrusted = isLocal || ['.sites.openai.com', '.openai.site', '.chatgpt-team.site', '.chatgpt.site'].some(suffix => host.endsWith(suffix));
  const image = isTrusted ? `${isLocal ? 'http' : 'https'}://${host}/og.png` : undefined;
  return {
    title, description,
    openGraph: { title, description, type: 'website', images: image ? [{ url: image, width: 1536, height: 1024, alt: 'Communication Without Borders — CEO Knowledge Map' }] : [] },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : [] },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
