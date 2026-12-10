import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/inter';
import './globals.css';
import { site } from '@/lib/site';
export const metadata: Metadata = {metadataBase:new URL(site.url), title:'Clarideias Digital | Sites, Sistemas e Marketing com Estratégia',description:'Sites profissionais, landing pages, sistemas, aplicativos, Google Ads, Meta Ads e Perfil da Empresa no Google. Tecnologia e estratégia com Bruno Mariano.',alternates:{canonical:'/'},openGraph:{type:'website',locale:'pt_BR',url:site.url,siteName:site.name,title:'Seu próximo grande passo é digital. | Clarideias',description:'Design, tecnologia e marketing para colocar seu negócio em movimento.',images:[{url:'/brand/social.png',width:1920,height:1080,alt:'Clarideias Digital'}]},twitter:{card:'summary_large_image'},robots:{index:true,follow:true},icons:{icon:'/icon.svg',apple:'/icon.svg'}};
export const viewport: Viewport = {themeColor:'#ffffff',width:'device-width',initialScale:1};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="pt-BR"><body>{children}</body></html>}
