import type { Metadata, Viewport } from 'next';
import { Fraunces, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const serif = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--police-serif',
});
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--police-mono' });

const titre = 'Mehdi El Abed : IoT, web et mobile';
const description =
  'Étudiant en master de recherche en informatique (systèmes pervasifs intelligents) à Sousse. Projets : la plateforme de cours Chrono-Carto et un système de détection d’incendie.';

export const metadata: Metadata = {
  metadataBase: new URL('https://mehdielabed.vercel.app'),
  title: titre,
  description,
  alternates: { canonical: '/' },
  openGraph: { title: titre, description, url: '/', locale: 'fr_FR', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#f3ede2' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
