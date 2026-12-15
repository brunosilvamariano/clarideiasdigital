// Centraliza contatos e identidade para manter todas as seções consistentes.
export const site = {
  name: 'Clarideias Digital', url: 'https://www.clarideias.com.br',
  email: 'clarideiasdigital@gmail.com', phone: '(47) 99159-7258',
  instagram: 'https://www.instagram.com/clarideiasdigital/',
};

// Captura escolhida para as prévias ao compartilhar o endereço do site.
export const shareImage = {
  url: '/brand/clarideias-compartilhamento.png',
  width: 3840,
  height: 1778,
  type: 'image/png',
  alt: 'Clarideias Digital — Seu próximo grande passo é digital.',
};
export function whatsapp(message = 'Olá, Bruno! Quero conversar sobre um projeto para minha empresa.') {
  return `https://wa.me/5547991597258?text=${encodeURIComponent(message)}`;
}
