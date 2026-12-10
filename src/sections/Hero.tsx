import { Check, MessageCircle } from 'lucide-react';
import { HeroVisual } from '@/components/HeroVisual';
import { whatsapp } from '@/lib/site';

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="little-line" /> IDEIAS CLARAS. NEGÓCIOS EM MOVIMENTO.</span>
          <h1>Seu próximo<br />grande passo<br />é <span className="gradient-text">digital.</span><span className="title-spark">✳</span></h1>
          <p>Conectamos design, tecnologia e marketing para transformar a presença digital da sua empresa em novas oportunidades.</p>
          <div className="hero-actions">
            <a className="button" href={whatsapp()} target="_blank" rel="noreferrer">Vamos tirar sua ideia do papel <MessageCircle size={18} /></a>
            <a className="text-link" href="#solucoes">Explore nossas soluções <span>↓</span></a>
          </div>
          <div className="hero-checks">
            <span><Check /> Estratégia antes de tudo</span>
            <span><Check /> Feito para o seu negócio</span>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="container expertise-strip">
        <span>DO PRIMEIRO CLIQUE<br /><b>à próxima conquista.</b></span>
        <div>Sites & landing pages</div><i>✳</i><div>Sistemas & apps</div><i>✳</i><div>Tráfego & performance</div>
      </div>
    </section>
  );
}
