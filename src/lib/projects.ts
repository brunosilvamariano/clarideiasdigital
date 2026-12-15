import fritzPreview from '../../public/projects/higienizacao-fritz.png';
import verticePreview from '../../public/projects/vertice-motors.png';

// Cadastre novos projetos aqui; a seção mantém a mesma apresentação para todos.
export const projects = [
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
];
