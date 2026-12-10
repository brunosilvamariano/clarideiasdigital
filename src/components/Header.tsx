'use client';
import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Brand } from './Brand';
import { whatsapp } from '@/lib/site';
export function Header() {
 const [open,setOpen] = useState(false);
 return <header className="header"><div className="container header-inner"><a href="#inicio" aria-label="Clarideias Digital, início"><Brand/></a><nav aria-label="Navegação principal" className={open?'navigation open':'navigation'}><a href="#solucoes" onClick={()=>setOpen(false)}>Soluções</a><a href="#projetos" onClick={()=>setOpen(false)}>Portfólio</a><a href="#processo" onClick={()=>setOpen(false)}>Como funciona</a><a href="#sobre" onClick={()=>setOpen(false)}>A Clarideias</a></nav><a className="button button-small header-cta" href={whatsapp()} target="_blank" rel="noreferrer">Vamos conversar <MessageCircle size={16}/></a><button className="menu-toggle" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>;
}

