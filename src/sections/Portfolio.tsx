import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';
import styles from './Portfolio.module.css';

// O mosaico reutiliza as capturas reais. Texto e status permanecem acessíveis em cada link.
export function Portfolio() {
  return (
    <section id="projetos" className={styles.section} aria-labelledby="portfolio-title">
      <div className="container">
        <h2 id="portfolio-title" className="sr-only">Boas ideias. Projetos que ganham vida.</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article id={`project-${project.id}`} className={`${styles.project} ${styles[`project${index + 1}`]}`} key={project.id}>
              <a href={project.url} className={styles.link} target="_blank" rel="noopener noreferrer" aria-labelledby={`title-${project.id}`} aria-describedby={`description-${project.id}${project.status ? ` status-${project.id}` : ''}`}>
                {project.status && <span id={`status-${project.id}`} className={styles.status}>{project.status}</span>}
                <div className={styles.frame}>
                  <div className={styles.browserBar} aria-hidden="true"><span><i /><i /><i /></span><span>{project.domain}</span></div>
                  <Image src={project.image} alt={project.imageAlt} sizes={index === 0 ? '(max-width: 760px) 90vw, 750px' : index === 3 ? '(max-width: 760px) 90vw, 850px' : '(max-width: 760px) 90vw, 440px'} className={styles.image} />
                </div>
                <div className={styles.caption}>
                  <h3 id={`title-${project.id}`}>{project.name}<ArrowUpRight size={17} aria-hidden="true" /></h3>
                  <p id={`description-${project.id}`}>{project.description} <span>Abre em nova aba.</span></p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
