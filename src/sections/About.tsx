import Image from 'next/image';
import { ArrowRight, GraduationCap, CodeXml, HeartHandshake } from 'lucide-react';
import { whatsapp } from '@/lib/site';
import styles from './About.module.css';

export function About() {
  return (
    <section id="sobre" className="section" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        {/* Retrato em moldura editorial, com identificação abaixo da foto. */}
        <figure className={styles.portrait}>
          <div className={styles.stage}>
            <div className={styles.arch} aria-hidden="true" />
            <span className={styles.signature} aria-hidden="true">CLARIDEIAS <span>DIGITAL</span></span>
            <Image
              src="/brand/bruno-mariano.webp"
              alt="Bruno Mariano, fundador da Clarideias Digital"
              width={2000}
              height={2000}
              sizes="(max-width: 760px) 120vw, 650px"
              className={styles.photo}
            />
            <div className={styles.accent} aria-hidden="true"><i /><i /><i /></div>
          </div>
          <figcaption className={styles.caption}>
            <div>
              <span className={styles.role}>FUNDADOR & CEO</span>
              <h3>Bruno Mariano</h3>
              <p>À frente da Clarideias Digital.</p>
            </div>
            <span className={styles.monogram} aria-hidden="true">bm<span>.</span></span>
          </figcaption>
        </figure>
        <div className={styles.copy}>
          <span className="eyebrow">TECNOLOGIA COM OLHAR DE NEGÓCIO</span>
          <h2 id="about-title">Por trás de cada ideia,<br />alguém que se <span className="highlight">importa.</span></h2>
          <p>A Clarideias nasceu para aproximar empresas do potencial do digital. À frente está Bruno Mariano, 37 anos, com formação em Análise e Desenvolvimento de Sistemas e Ciências Contábeis.</p>
          <p>Uma combinação que conecta tecnologia, organização e visão de negócio. Para criar soluções que fazem sentido para quem usa — e para quem empreende.</p>
          <div className={styles.values}>
            <span><CodeXml /> Visão técnica</span>
            <span><GraduationCap /> Visão de negócio</span>
            <span><HeartHandshake /> Atendimento próximo</span>
          </div>
          <a className="text-link" href={whatsapp()} target="_blank" rel="noopener noreferrer"><span>Converse diretamente com o Bruno</span><ArrowRight size={20} /></a>
        </div>
      </div>
    </section>
  );
}
