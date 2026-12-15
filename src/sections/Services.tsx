import { ArrowRight, Check, Globe2, MapPin, Megaphone, MousePointer2, PanelsTopLeft, Smartphone } from 'lucide-react';
import { whatsapp } from '@/lib/site';
import styles from './Services.module.css';

const services = [
  { icon: Globe2, title: 'Sites que representam.', description: 'Uma presença profissional que transmite confiança e apresenta o melhor da sua empresa.', tags: ['Sites institucionais', 'SEO técnico'], art: 'website', tone: 'yellow' },
  { icon: MousePointer2, title: 'Páginas que convertem.', description: 'Landing pages com uma mensagem clara e um caminho simples entre o interesse e o contato.', tags: ['Landing pages', 'Campanhas'], art: 'landing', tone: 'sky' },
  { icon: PanelsTopLeft, title: 'Sistemas que simplificam.', description: 'Ferramentas sob medida para organizar processos e facilitar a rotina do seu negócio.', tags: ['Sistemas web', 'Automações'], art: 'system', tone: 'lilac' },
  { icon: Smartphone, title: 'Apps que aproximam.', description: 'Experiências intuitivas que colocam sua solução na palma da mão dos seus clientes.', tags: ['Aplicativos', 'Experiência do usuário'], art: 'app', tone: 'mint' },
  { icon: Megaphone, title: 'Anúncios com direção.', description: 'Google Ads e Meta Ads com estratégia, acompanhamento e foco nas oportunidades certas.', tags: ['Google Ads', 'Meta Ads'], art: 'ads', tone: 'yellow' },
  { icon: MapPin, title: 'Sua empresa no mapa.', description: 'Organização e otimização do Perfil da Empresa no Google para facilitar sua descoberta.', tags: ['Google Meu Negócio', 'Presença local'], art: 'map', tone: 'sky' },
];

// Ilustrações vetoriais locais, no enquadramento dos cartões de artigos da referência.
function ServiceArt({ type, icon: Icon }: { type: string; icon: typeof Globe2 }) {
  return (
    <div className={`${styles.art} ${styles[type]}`} aria-hidden="true">
      <span className={styles.orbit} />
      <div className={styles.sheet}>
        <div className={styles.sheetBar}><i /><i /><i /></div>
        <div className={styles.sheetBody}><Icon size={43} strokeWidth={1.8} /><span /><span /><b /></div>
      </div>
      <div className={styles.tile}><Icon size={32} strokeWidth={1.8} /></div>
      <span className={styles.confetti} />
    </div>
  );
}

export function Services() {
  return (
    <section id="solucoes" className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <div className={styles.heading}>
          <div><h2 id="services-title">Soluções que se conectam.</h2><p>Da sua primeira presença online a uma operação mais inteligente. A solução certa para o momento do seu negócio.</p></div>
          <a className="text-link" href={whatsapp()} target="_blank" rel="noopener noreferrer"><span>Encontre sua solução</span><ArrowRight size={20} /></a>
        </div>
        <div className={styles.grid}>
          {services.map(({ icon, ...service }) => (
            <a className={styles.card} href={whatsapp(`Olá! Tenho interesse em ${service.tags[0].toLowerCase()}. Podemos conversar?`)} target="_blank" rel="noopener noreferrer" key={service.title}>
              <div className={`${styles.thumbnail} ${styles[service.tone]}`}><ServiceArt type={service.art} icon={icon} /></div>
              <div className={styles.tags}><span>{service.tags[0]}</span><span>{service.tags[1]}</span></div>
              <h3>{service.title}<ArrowRight size={20} aria-hidden="true" /></h3>
              <p>{service.description}</p>
            </a>
          ))}
        </div>
        <p className={styles.note}><Check size={18} />Design responsivo, atenção à acessibilidade e boas práticas de SEO desde a estrutura.</p>
      </div>
    </section>
  );
}
