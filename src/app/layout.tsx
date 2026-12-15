import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import './globals.css';
import { shareImage, site } from '@/lib/site';

const shareTitle = 'Seu próximo grande passo é digital. | Clarideias';
const shareDescription = 'Design, tecnologia e marketing para colocar seu negócio em movimento.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Clarideias Digital | Sites, Sistemas e Marketing com Estratégia',
  description: 'Sites profissionais, landing pages, sistemas, aplicativos, Google Ads, Meta Ads e Perfil da Empresa no Google. Tecnologia e estratégia com Bruno Mariano.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'pt_BR', url: site.url, siteName: site.name,
    title: shareTitle, description: shareDescription, images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image', title: shareTitle, description: shareDescription,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
};

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
