import Image from 'next/image';
import { projects } from '@/lib/projects';
import styles from './Portfolio.module.css';

// Portfólio com projetos reais e identificação das experiências em desenvolvimento.
export function Portfolio() {
  return (
    <section id="projetos" className="section" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DO PLANEJAMENTO AO MUNDO REAL</span>
            <h2 id="portfolio-title">Boas ideias.<br />Projetos que ganham vida.</h2>
          </div>
          <p>Conheça sites e sistemas da Clarideias e explore soluções para diferentes negócios.</p>
        </div>

        <div className={styles.list}>
          {projects.map((project) => (
            <article className={styles.project} key={project.id} aria-labelledby={`project-${project.id}`}>
              <a
                href={project.url}
                className={styles.preview}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Conhecer ${project.name}${project.status ? ', em desenvolvimento' : ''} (abre em nova aba)`}
              >
                <div className={styles.browserBar} aria-hidden="true">
                  <span className={styles.dots}><i /><i /><i /></span>
                  <span>{project.domain}</span>
                </div>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1300px) 60vw, 780px"
                  className={styles.image}
                />
              </a>

              <div className={styles.copy}>
                <span className={styles.category}>{project.category}</span>
                {project.status && <span className={styles.status}>{project.status}</span>}
                <h3 id={`project-${project.id}`}>{project.name}</h3>
                <p>{project.description}</p>
                <ul className={styles.features} aria-label={`Destaques do projeto ${project.name}`}>
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <a className={`button ${styles.visit}`} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.linkLabel ?? 'Visitar site'} ${project.name} (abre em nova aba)`}>
                  {project.linkLabel ?? 'Visitar site'} <span className={styles.newTab}>(nova aba)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

