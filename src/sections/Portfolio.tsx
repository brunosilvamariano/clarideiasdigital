import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';
import styles from './Portfolio.module.css';

// Cartões horizontais preservam integralmente as quatro capturas fornecidas.
export function Portfolio() {
  return (
    <section id="projetos" className={styles.section} aria-labelledby="portfolio-title">
      <div className="container">
        <h2 id="portfolio-title" className="sr-only">Boas ideias. Projetos que ganham vida.</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article id={`project-${project.id}`} className={`${styles.project} ${styles[`project${index + 1}`]}`} key={project.id}>
              <a href={project.url} className={styles.link} target="_blank" rel="noopener noreferrer" aria-labelledby={`title-${project.id}`} aria-describedby={`description-${project.id}${project.status ? ` status-${project.id}` : ''}`}>
                <div className={styles.preview}>
                  <div className={styles.frame}>
                    <div className={styles.browserBar} aria-hidden="true"><span><i /><i /><i /></span><span>{project.domain}</span><ArrowUpRight size={13} /></div>
                    <Image src={project.image} alt={project.imageAlt} sizes="(max-width: 760px) calc(100vw - 72px), (max-width: 1248px) 43vw, 520px" className={styles.image} />
                  </div>
                </div>
                <div className={styles.copy}>
                  <div className={styles.meta}><span>{project.category}</span>{project.status && <span id={`status-${project.id}`} className={styles.status}>{project.status}</span>}</div>
                  <div className={styles.titleRow}><h3 id={`title-${project.id}`}>{project.name}</h3><span className={styles.arrow} aria-hidden="true"><ArrowUpRight size={24} /></span></div>
                  <p id={`description-${project.id}`}>{project.description}</p>
                  <span className={styles.visit}>{project.linkLabel ?? 'Visitar site'}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
