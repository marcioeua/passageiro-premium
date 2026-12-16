// Configurações globais do blog — edite aqui.
export const SITE_TITLE = 'Passageiro Premium';
export const SITE_TAGLINE = 'Viaje melhor, gaste menos';
export const SITE_DESCRIPTION =
  'Dicas de viagem, milhas, salas VIP, classe executiva e roteiros para quem quer viajar com conforto pagando menos.';
export const SITE_LANG = 'pt-BR';

// Google AdSense: substitua pelo seu ID de editor (ca-pub-XXXXXXXXXXXXXXXX).
// Enquanto estiver vazio, os blocos de anúncio aparecem como placeholders.
export const ADSENSE_CLIENT = '';

export const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/categoria/milhas/', label: 'Milhas' },
  { href: '/categoria/destinos/', label: 'Destinos' },
  { href: '/categoria/cartoes/', label: 'Cartões' },
  { href: '/categoria/salas-vip/', label: 'Salas VIP' },
  { href: '/categoria/dicas/', label: 'Dicas' },
  { href: '/blog/', label: 'Blog' },
];

export const CATEGORIES: Record<string, string> = {
  milhas: 'Milhas e Pontos',
  destinos: 'Destinos',
  dicas: 'Dicas de Viagem',
  cartoes: 'Cartões de Crédito',
  'salas-vip': 'Salas VIP',
};

export const POSTS_PER_PAGE = 9;

// Autor: foto usada no quadro do fim dos artigos e na página Sobre.
// Deixe vazio enquanto não houver foto (aparecem as iniciais). Ex.: '/fotos/autor/marcio-andrade.jpg'
export const AUTHOR_NAME = 'Marcio Andrade';
export const AUTHOR_PHOTO = '';
export const AUTHOR_BIO =
  'Apaixonado por viagens, usa milhas desde 2021 para viajar mais e melhor gastando menos. Criou o Passageiro Premium para compartilhar, com pesquisa em fontes oficiais, as estratégias que aprendeu na prática.';
