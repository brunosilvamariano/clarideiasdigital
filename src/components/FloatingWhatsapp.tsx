import { whatsapp } from '@/lib/site';
import styles from './FloatingWhatsapp.module.css';

// Acesso persistente, sem rastreamento ou abertura automática de conversa.
export function FloatingWhatsapp() {
  return (
    <a href={whatsapp()} className={styles.button} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Clarideias pelo WhatsApp (abre em nova aba)">
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M27 15.5A11.5 11.5 0 0 1 9.7 25.4L4 27l1.6-5.6A11.5 11.5 0 1 1 27 15.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M11.4 9.6c-.4-.3-1.3-.2-1.6.3-.8 1.2-.8 2.4-.1 4 1.3 3 3.7 5.4 6.8 6.8 1.7.8 3 .7 4.1-.2.5-.4.7-1.4.3-1.7l-2.2-1.5c-.3-.2-.7-.2-1 .2l-.9 1c-1.8-.7-3.6-2.5-4.4-4.3l.9-1c.3-.3.4-.7.2-1l-1.5-2.6-.6-.1Z" fill="currentColor" /></svg>
      <span className={styles.label}>Vamos conversar</span>
    </a>
  );
}
