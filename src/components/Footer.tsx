import { Brand } from './Brand';
import { site, whatsapp } from '@/lib/site';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <a href="#inicio" aria-label="Clarideias Digitais, voltar ao início"><Brand /></a>
            <p>Clareza para criar.<br />Estratégia para crescer.</p>
          </div>
          <div className="footer-links"><h3>Explore</h3><a href="#projetos">Projetos</a><a href="#duvidas">Perguntas frequentes</a><a href="#sobre">A Clarideias</a><a href="#solucoes">Soluções</a><a href="#contato">Contato</a></div>
          <div className="footer-links"><h3>Vamos conversar</h3><a href={`mailto:${site.email}`}>{site.email}</a><a href={whatsapp()} target="_blank" rel="noopener noreferrer">{site.phone}</a><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></div>
          <div className="footer-links"><h3>O que fazemos</h3><a href="#solucoes">Sites & landing pages</a><a href="#solucoes">Sistemas & apps</a><a href="#solucoes">Tráfego & performance</a></div>
        </div>
        <span className="footer-wordmark" aria-hidden="true">Clarideias</span>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Clarideias Digital. Todos os direitos reservados.</span><span>Feito com intenção. E boas ideias.</span></div>
      </div>
    </footer>
  );
}
