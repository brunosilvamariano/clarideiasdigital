import Image from 'next/image';
import fritzPreview from '../../public/projects/higienizacao-fritz.png';
import styles from './Portfolio.module.css';

const fritzUrl = 'https://higienizacaofritz.com.br/';

// Portfólio com projetos reais e acesso direto aos sites publicados.
export function Portfolio() {
  return (
    <section id="projetos" className="section" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DO PLANEJAMENTO AO MUNDO REAL</span>
            <h2 id="portfolio-title">Boas ideias.<br />Projetos que já estão no ar.</h2>
          </div>
          <p>Conheça um trabalho da Clarideias e explore de perto como uma presença digital ganha forma.</p>
        </div>

        <article className={styles.project}>
          <a
            href={fritzUrl}
            className={styles.preview}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitar o site Higienização Fritz (abre em nova aba)"
          >
            <div className={styles.browserBar} aria-hidden="true">
              <span className={styles.dots}><i /><i /><i /></span>
              <span>higienizacaofritz.com.br</span>
            </div>
            <Image
              src={fritzPreview}
              alt="Página inicial do Higienização Fritz, com apresentação dos serviços e solicitação de orçamento pelo WhatsApp."
              sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1300px) 60vw, 780px"
              className={styles.image}
            />
          </a>

          <div className={styles.copy}>
            <span className={styles.category}>SITE INSTITUCIONAL · SERVIÇOS LOCAIS</span>
            <h3>Higienização Fritz</h3>
            <p>Uma presença digital para apresentar os serviços de higienização e impermeabilização de estofados em Joinville e região, com um caminho direto para solicitar orçamento pelo WhatsApp.</p>
            <ul className={styles.features} aria-label="Destaques do projeto">
              <li>Apresentação dos serviços</li>
              <li>Identidade visual da empresa</li>
              <li>Contato pelo WhatsApp</li>
            </ul>
            <a className={`button ${styles.visit}`} href={fritzUrl} target="_blank" rel="noopener noreferrer">
              Visitar site <span className={styles.newTab}>(nova aba)</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

