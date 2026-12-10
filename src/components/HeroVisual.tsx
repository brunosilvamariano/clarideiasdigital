import { Braces, Check, Layers2, LockKeyhole, MousePointer2 } from 'lucide-react';
import styles from './HeroVisual.module.css';

// Composição vetorial e CSS: leve, local e nítida em telas de alta resolução.
// O conteúdo é ilustrativo; não apresenta resultados ou métricas de clientes.
export function HeroVisual() {
  return (
    <figure className={styles.scene} aria-label="Conceito de experiência digital da Clarideias: design, tecnologia e conexão">
      <div className={styles.halo} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <figcaption className={styles.studioLabel}>
        <span aria-hidden="true" /> EXPLORAÇÃO VISUAL · CLARIDEIAS DIGITAL
      </figcaption>

      <div className={styles.browser} aria-hidden="true">
        <div className={styles.browserBar}>
          <div className={styles.windowControls}><i /><i /><i /></div>
          <span className={styles.address}><LockKeyhole /> clarideias.studio</span>
          <Layers2 className={styles.browserIcon} />
        </div>
        <div className={styles.canvas}>
          <div className={styles.projectNav}>
            <span className={styles.wordmark}>clarideias<span>.</span></span>
            <span>Estratégia &nbsp; Design &nbsp; Tecnologia</span>
            <span className={styles.navMenu}><i /><i /></span>
          </div>
          <div className={styles.projectCopy}>
            <span className={styles.overline}>DIGITAL, COM INTENÇÃO.</span>
            <div className={styles.headline}>Ideias que<br />abrem novos<br /><span>caminhos.</span></div>
            <p>Uma nova perspectiva para a sua marca.</p>
            <span className={styles.mockCta}>Vamos criar juntos <span>+</span></span>
          </div>

          <div className={styles.sculpture}>
            <div className={styles.sculptureShadow} />
            <div className={styles.ringBack} />
            <div className={styles.ringFront} />
            <div className={styles.pearl} />
            <div className={styles.orbitPoint} />
          </div>

          <div className={styles.projectFooter}>
            <span><i /> Feito para conectar.</span>
            <span>DESIGN & TECNOLOGIA</span>
          </div>
        </div>
      </div>

      <div className={styles.connectionCard} aria-hidden="true">
        <div className={styles.cardTop}><span className={styles.cardIcon}><MousePointer2 /></span><span>EXPERIÊNCIAS QUE CONECTAM</span></div>
        <div className={styles.cardTitle}>Do primeiro clique<br />à próxima conquista<span>.</span></div>
        <svg className={styles.connectionLine} viewBox="0 0 240 75" fill="none">
          <defs>
            <linearGradient id="hero-connection-gradient" x1="4" y1="60" x2="230" y2="12" gradientUnits="userSpaceOnUse"><stop stopColor="#a5b5ff" /><stop offset=".55" stopColor="#5e6df5" /><stop offset="1" stopColor="#15bca3" /></linearGradient>
          </defs>
          <path d="M4 63H236M4 39H236M4 15H236" stroke="#eff2f7" />
          <path d="M5 60C35 60 28 37 58 37S93 64 122 40S158 41 182 22S211 13 231 13" stroke="url(#hero-connection-gradient)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="231" cy="13" r="8" fill="#ddf8ef" /><circle cx="231" cy="13" r="3.5" fill="#13b698" />
        </svg>
        <div className={styles.cardBottom}><span>Estratégia em cada detalhe</span><Check /></div>
      </div>

      <div className={styles.craftLabel} aria-hidden="true">
        <span className={styles.craftIcon}><Braces /></span>
        <span><b>Além da estética.</b><small>Inteligência em cada interação.</small></span>
      </div>
    </figure>
  );
}
