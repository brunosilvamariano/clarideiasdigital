import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsapp } from '@/components/FloatingWhatsapp';
import { Hero } from '@/sections/Hero';
import { Portfolio } from '@/sections/Portfolio';
import { Faq } from '@/sections/Faq';
import { About } from '@/sections/About';
import { Services } from '@/sections/Services';
import { Contact } from '@/sections/Contact';
import { shareImage, site } from '@/lib/site';

const schema = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService',
  name: site.name, url: site.url, email: site.email, telephone: '+5547991597258',
  image: `${site.url}${shareImage.url}`, sameAs: [site.instagram],
  founder: { '@type': 'Person', name: 'Bruno Mariano', jobTitle: 'Fundador e CEO' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Soluções digitais',
    itemListElement: ['Sites institucionais', 'Landing pages', 'Sistemas web', 'Aplicativos', 'Google Ads', 'Meta Ads', 'Perfil da Empresa no Google'].map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo"><Hero /><Portfolio /><Faq /><About /><Services /><Contact /></main>
      <Footer />
      <FloatingWhatsapp />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  );
}
