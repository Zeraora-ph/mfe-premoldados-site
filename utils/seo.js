import { Platform } from 'react-native';

// Função para atualizar meta tags dinamicamente
export const updateSEO = (title, description, keywords = '') => {
  if (Platform.OS !== 'web') return;

  // Atualizar título
  document.title = `${title} - MFE Pré Moldados`;

  // Atualizar meta description
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', description);
  }

  // Atualizar meta keywords se fornecido
  if (keywords) {
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    }
  }

  // Atualizar Open Graph
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', title);
  }

  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) {
    ogDescription.setAttribute('content', description);
  }
};

// Meta tags por página
export const pageSEO = {
  Início: {
    title: 'Início',
    description: 'MFE Pré Moldados - Solidez e inovação em concreto pré-moldado. Especializada em lajes, blocos e soluções para construção civil em Xerém/RJ.',
    keywords: 'pré-moldados, concreto, construção civil, lajes, blocos, Xerém, Rio de Janeiro'
  },
  Sobre: {
    title: 'Sobre Nós',
    description: 'Conheça a MFE Pré Moldados. Empresa especializada em concreto pré-moldado que une experiência e inovação na construção civil.',
    keywords: 'sobre, empresa, história, experiência, concreto pré-moldado'
  },
  Catalogo: {
    title: 'Catálogo de Produtos',
    description: 'Explore nosso catálogo completo: blocos de vedação, lajes pré-moldadas, piso grama, cobogós e muito mais. Qualidade garantida.',
    keywords: 'catálogo, produtos, blocos, lajes, piso grama, cobogó, mourão, canaleta'
  },
  Contato: {
    title: 'Contato',
    description: 'Entre em contato com a MFE Pré Moldados. Telefones: (21) 98414-8121 / (21) 98510-9827. Email: mfelajes@gmail.com',
    keywords: 'contato, telefone, email, endereço, orçamento, Xerém'
  }
};