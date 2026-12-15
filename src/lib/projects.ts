import type { StaticImageData } from 'next/image';
import fritzPreview from '../../public/projects/higienizacao-fritz.png';
import verticePreview from '../../public/projects/vertice-motors.png';
import bizpeekPreview from '../../public/projects/bizpeek.png';
import agenbarberPreview from '../../public/projects/agenbarber.png';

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
    id: 'vertice-motors',
    name: 'Vértice Motors',
    url: 'https://verticemotors-alpha.vercel.app/',
    domain: 'verticemotors-alpha.vercel.app',
    category: 'SITE AUTOMOTIVO · VITRINE DE VEÍCULOS',
    description: 'Uma experiência digital para apresentar a Vértice Motors e seu estoque de veículos, com uma identidade visual marcante e acesso direto ao atendimento pelo WhatsApp.',
    features: ['Apresentação da marca', 'Vitrine de veículos', 'Contato pelo WhatsApp'],
    image: verticePreview,
    imageAlt: 'Página inicial da Vértice Motors, com destaque para um veículo Volkswagen, navegação para o estoque e contato pelo WhatsApp.',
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
    id: 'agenbarber',
    name: 'Agenbarber',
    url: 'https://agenbarber.vercel.app/entrar',
    domain: 'agenbarber.vercel.app',
    category: 'SISTEMA WEB · GESTÃO DE BARBEARIAS',
    description: 'Um sistema para gestão de barbearias em desenvolvimento, pensado para apoiar a organização da rotina do negócio em uma experiência simples e com personalidade.',
    features: ['Gestão de barbearias', 'Experiência de acesso', 'Design com identidade'],
    image: agenbarberPreview,
    imageAlt: 'Tela de acesso do Agenbarber, com fotografia de uma barbearia, tons acolhedores e formulário para entrar na conta.',
    status: 'Em desenvolvimento',
    linkLabel: 'Ver prévia',
  },
];
