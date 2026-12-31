import type { StaticImageData } from 'next/image';
import fritzPreview from '../../public/projects/higienizacao-fritz.png';
import brasaPreview from '../../public/projects/brasa-47.png';
import bizpeekPreview from '../../public/projects/bizpeek.png';
import auriaPreview from '../../public/projects/auria-mobile.png';
import ruaroPreview from '../../public/projects/ruaro-personal.jpg';
import luxePreview from '../../public/projects/luxe-beauty.jpg';

type Project = {
  id: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  description: string;
  features: string[];
  image: StaticImageData;
  imageAlt: string;
  status?: 'Em desenvolvimento';
  linkLabel?: string;
};

// Cadastre novos projetos aqui; a seção mantém a mesma apresentação para todos.
export const projects: Project[] = [
  {
    id: 'higienizacao-fritz',
    name: 'Higienização Fritz',
    url: 'https://higienizacaofritz.com.br/',
    domain: 'higienizacaofritz.com.br',
    category: 'SITE INSTITUCIONAL · SERVIÇOS LOCAIS',
    description: 'Uma presença digital para apresentar os serviços de higienização e impermeabilização de estofados em Joinville e região, com um caminho direto para solicitar orçamento pelo WhatsApp.',
    features: ['Apresentação dos serviços', 'Identidade visual da empresa', 'Contato pelo WhatsApp'],
    image: fritzPreview,
    imageAlt: 'Página inicial do Higienização Fritz, com apresentação dos serviços e solicitação de orçamento pelo WhatsApp.',
  },
  {
    id: 'brasa-47',
    name: 'Brasa 47',
    url: 'https://brasaburgues.vercel.app/',
    domain: 'brasaburgues.vercel.app',
    category: 'CARDÁPIO DIGITAL · PAINEL ADMINISTRATIVO',
    description: 'Um cardápio digital para explorar os lanches, montar o próprio burger e enviar o pedido pelo WhatsApp, com identidade visual marcante e painel administrativo para a operação.',
    features: ['Cardápio digital', 'Montador de burger', 'Painel administrativo'],
    image: brasaPreview,
    imageAlt: 'Página inicial da Brasa 47, com o título Seu burger. Suas regras., um hambúrguer e acesso ao cardápio e ao montador.',
  },
  {
    id: 'bizpeek',
    name: 'BizPeek',
    url: 'https://leedsnew.vercel.app/login',
    domain: 'leedsnew.vercel.app',
    category: 'SISTEMA WEB · PROSPECÇÃO E GESTÃO COMERCIAL',
    description: 'Um sistema web voltado à prospecção e à gestão comercial, com uma experiência de acesso que conecta a identidade da marca ao ambiente de trabalho.',
    features: ['Sistema web', 'Identidade visual da marca', 'Área de acesso'],
    image: bizpeekPreview,
    imageAlt: 'Tela de acesso do BizPeek, com identidade visual azul, uma cidade conectada ao fundo e formulário de entrada no workspace.',
    linkLabel: 'Conhecer projeto',
  },
  {
    id: 'auria-mobile',
    name: 'Áuria Mobile',
    url: 'https://mobilecelulares.vercel.app/',
    domain: 'mobilecelulares.vercel.app',
    category: 'CATÁLOGO DIGITAL · PAINEL ADMINISTRATIVO',
    description: 'Uma loja de celulares com catálogo de produtos, carrinho e pedidos pelo WhatsApp, acompanhada de painel administrativo para gerenciar o negócio.',
    features: ['Catálogo de produtos', 'Carrinho e pedidos pelo WhatsApp', 'Painel administrativo'],
    image: auriaPreview,
    imageAlt: 'Página inicial da Áuria Mobile, com busca de produtos, carrinho e destaque para celulares e pedidos pelo WhatsApp.',
  },
  {
    id: 'ruaro-personal',
    name: 'Ruaro Personal',
    url: 'https://ruaropersonal.vercel.app/',
    domain: 'ruaropersonal.vercel.app',
    category: 'SITE INSTITUCIONAL · PERSONAL TRAINING',
    description: 'Uma presença digital para apresentar o trabalho do Ruaro, os serviços de personal training e o universo do treino, com galeria e contato direto pelo WhatsApp.',
    features: ['Apresentação dos serviços', 'Galeria de imagens', 'Contato pelo WhatsApp'],
    image: ruaroPreview,
    imageAlt: 'Página inicial do Ruaro Personal, com fotografia em preto e branco, o título Treine com propósito e botões de contato.',
  },
  {
    id: 'luxe-beauty',
    name: 'Luxe Beauty',
    url: 'https://luxebeauty-bice.vercel.app/',
    domain: 'luxebeauty-bice.vercel.app',
    category: 'SITE INSTITUCIONAL · BELEZA E ESTÉTICA',
    description: 'Um site para apresentar os serviços de cílios, sobrancelhas e epilação da Janice em Joinville, com trabalhos reais, avaliações e agendamento pelo WhatsApp.',
    features: ['Galeria de trabalhos', 'Avaliações de clientes', 'Agendamento pelo WhatsApp'],
    image: luxePreview,
    imageAlt: 'Página inicial da Luxe Beauty, com identidade visual clara, fotografias de cílios e sobrancelhas e acesso ao agendamento.',
  },
];
