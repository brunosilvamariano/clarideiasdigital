import { ArrowRight } from 'lucide-react';
import { site, whatsapp } from '@/lib/site';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <section id="contato" className={styles.section} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.decoration} aria-hidden="true"><i /><i /></div>
          <div className={styles.copy}>
            <h2 id="contact-title">Uma boa conversa.<br />Uma grande ideia.</h2>
            <p>Conte o que você tem em mente.<br />Vamos encontrar o melhor caminho para o seu negócio.</p>
          </div>
          <div className={styles.actions}>
            <a className="button" href={whatsapp()} target="_blank" rel="noopener noreferrer">Fale com a Clarideias <ArrowRight size={20} /></a>
            <a className={styles.profileLink} href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Clarideias Digital (abre em nova aba)">@clarideiasdigital</a>
            <a className={styles.phone} href={whatsapp()} target="_blank" rel="noopener noreferrer">{site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
