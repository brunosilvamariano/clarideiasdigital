'use client';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Brand } from './Brand';

const links = [['#projetos', 'Projetos'], ['#duvidas', 'FAQ'], ['#sobre', 'Sobre'], ['#solucoes', 'Soluções']];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#inicio" aria-label="Clarideias Digitais, início"><Brand /></a>
        <nav id="main-navigation" aria-label="Navegação principal" className={open ? 'navigation open' : 'navigation'} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }}>
          {links.map(([href, text]) => <a href={href} key={href} onClick={() => setOpen(false)}>{text}</a>)}
        </nav>
        <a className="button button-small header-cta" href="#contato" onClick={() => setOpen(false)}>Contato</a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
