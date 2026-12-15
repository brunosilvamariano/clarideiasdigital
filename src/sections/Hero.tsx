import { ArrowDown, ArrowRight } from 'lucide-react';
import { whatsapp } from '@/lib/site';
import styles from './Hero.module.css';

// A primeira dobra mantém a mensagem da Clarideias na composição da referência.
export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <h1 id="hero-title">Seu próximo<br /><span className={styles.orange}>grande passo</span><br />é <span className={styles.blue}>digital.</span></h1>
          <p>Conectamos design, tecnologia e marketing para transformar a presença digital da sua empresa em novas oportunidades.</p>
          <div className={styles.actions}>
            <a className="button" href={whatsapp()} target="_blank" rel="noopener noreferrer">Vamos tirar sua ideia do papel <ArrowRight size={20} /></a>
            <a className="text-link" href="#projetos"><span>Conheça os projetos</span><ArrowDown size={20} /></a>
          </div>
        </div>
        <a href="#contato" className={styles.sticker} aria-label="Clareza para criar. Estratégia para crescer. Vamos conversar."><span>Clareza para criar.<br />Estratégia para crescer.</span></a>
      </div>
    </section>
  );
}
