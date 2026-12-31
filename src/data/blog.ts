// Postagens do blog alimentadas pelas atualizações publicadas no Perfil da
// Empresa da AJP Refrigeração no Google. A sincronização automática importa
// apenas postagens LIVE novas, deduplicando pelo googlePostName.
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // AAAA-MM-DD
  paragraphs: string[];
  image: string;
  imageAlt: string;
  serviceSlug?: string;
  googlePostUrl?: string;
  googlePostName?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'higienizacao-de-ar-condicionado-em-sao-jose-dos-campos',
    title: 'Higienização de ar-condicionado em São José dos Campos',
    description:
      'Higienização e limpeza de ar-condicionado em São José dos Campos, conforme o tipo de aparelho e a necessidade identificada na avaliação do equipamento.',
    date: '2026-12-31',
    paragraphs: [
      'Filtro sujo é só a parte visível. Com o uso, o ar-condicionado acumula sujeira também nas partes internas do equipamento.',
      'A AJP Refrigeração realiza higienização e limpeza de ar-condicionado em São José dos Campos, conforme o tipo de aparelho e a necessidade identificada na avaliação.',
      'A frequência ideal varia com o uso, o ambiente e a orientação do fabricante. Para consultar, informe o modelo do aparelho e onde ele está instalado.',
    ],
    image:
      'https://lh3.googleusercontent.com/p/AF1QipN3ytTiOJUHLEV4WEc3P-7ynaemdpBaEB7SvCBg=w1200',
    imageAlt: 'Higienização de ar-condicionado da AJP Refrigeração em São José dos Campos',
    serviceSlug: 'higienizacao-de-ar-condicionado',
    googlePostUrl:
      'https://local.google.com/place?id=15944358797666874442&use=posts&lpsid=CAIQACoeChxtc3BfaDpyXzduSkVUR01UWW1NZ1NvazMyR0FR',
    googlePostName:
      'accounts/106010659969720766631/locations/3984262458105577973/localPosts/2110854360016038836',
  },
  {
    slug: 'conserto-de-ar-condicionado-em-sao-jose-dos-campos',
    title: 'Conserto de ar-condicionado em São José dos Campos',
    description:
      'Conserto de ar-condicionado em São José dos Campos com avaliação da falha, para aparelhos que não ligam, fazem ruído ou perderam rendimento.',
    date: '2026-12-27',
    paragraphs: [
      'Ar-condicionado que não liga, apresenta ruído ou parou de climatizar como antes precisa de avaliação técnica.',
      'A AJP Refrigeração faz conserto de ar-condicionado em São José dos Campos, avaliando a falha do equipamento antes de indicar o reparo, para o cliente entender o que aconteceu com o aparelho.',
      'Ao chamar, informe a marca e o modelo, descreva o sintoma e diga há quanto tempo o problema aparece. Isso ajuda a preparar o atendimento.',
    ],
    image:
      'https://lh3.googleusercontent.com/p/AF1QipPLTpsDRijqdOflGNTckCdgRKNJLOAIEKxVMhhz=w1200',
    imageAlt: 'Conserto de ar-condicionado da AJP Refrigeração em São José dos Campos',
    serviceSlug: 'conserto-de-ar-condicionado',
    googlePostUrl:
      'https://local.google.com/place?id=15944358797666874442&use=posts&lpsid=CAIQACoeChxtc3BfaDpYNXMtMzZnS1kyVEkxSlFra01jdWtn',
    googlePostName:
      'accounts/106010659969720766631/locations/3984262458105577973/localPosts/3813033160334694275',
  },
  {
    slug: 'instalacao-de-ar-condicionado-em-sao-jose-dos-campos',
    title: 'Instalação de ar-condicionado em São José dos Campos',
    description:
      'Instalação de ar-condicionado em residências e comércios em São José dos Campos, com atenção ao posicionamento da evaporadora e da condensadora.',
    date: '2026-12-23',
    paragraphs: [
      'Comprou um ar-condicionado novo ou vai trocar o aparelho de lugar em São José dos Campos?',
      'A AJP Refrigeração realiza instalação de ar-condicionado em residências e comércios, com atenção ao posicionamento da evaporadora e da condensadora, às conexões e ao funcionamento do equipamento depois de instalado.',
      'Para consultar o serviço, informe a marca e o modelo do aparelho, a capacidade em BTUs, o bairro e se o local já tem infraestrutura para a instalação.',
      'Atendimento em São José dos Campos e região.',
    ],
    image:
      'https://lh3.googleusercontent.com/p/AF1QipNVvKcapfEtnACCvp9Cp1QAQMJl4SqyswAp-nml=w1200',
    imageAlt: 'Instalação de ar-condicionado da AJP Refrigeração em São José dos Campos',
    serviceSlug: 'instalacao-de-ar-condicionado',
    googlePostUrl:
      'https://local.google.com/place?id=15944358797666874442&use=posts&lpsid=CAIQACoeChxtc3BfaDp2bmZ2UV9oX1dMYjRTRWR5SnRPYUFR',
    googlePostName:
      'accounts/106010659969720766631/locations/3984262458105577973/localPosts/8809940982154341905',
  },
  {
    slug: 'instalacao-e-manutencao-de-ar-condicionado-em-sao-jose-dos-campos',
    title: 'Instalação e manutenção de ar-condicionado em São José dos Campos',
    description:
      'Instalação, manutenção preventiva e corretiva, conserto, higienização e infraestrutura de ar-condicionado em São José dos Campos, além de geladeiras e freezers.',
    date: '2026-11-23',
    paragraphs: [
      'Precisa instalar ou fazer a manutenção do seu ar-condicionado em São José dos Campos?',
      'A AJP Refrigeração trabalha com instalação de ar-condicionado, manutenção preventiva e corretiva, conserto, higienização e infraestrutura para climatização de ambientes.',
      'Também realizamos manutenção de geladeiras e freezers, atendendo residências e estabelecimentos comerciais.',
      'Atendemos a região central, Zona Sul e demais bairros de São José dos Campos – SP.',
      'Entre em contato com a AJP Refrigeração e solicite seu orçamento!',
    ],
    image:
      'https://lh3.googleusercontent.com/p/AF1QipMMr7GrPY77zj77YS_tgCwxJbMYwWbpbBRTRXor=w1200',
    imageAlt: 'Serviço de ar-condicionado da AJP Refrigeração em São José dos Campos',
    serviceSlug: 'instalacao-de-ar-condicionado',
    googlePostUrl:
      'https://local.google.com/place?id=15944358797666874442&use=posts&lpsid=CAIQACoeChxtc3BfaDpnbURtdEo2QTFnQVktRXp1bTM5c3dR',
    googlePostName:
      'accounts/106010659969720766631/locations/3984262458105577973/localPosts/326330537081918918',
  },
  {
    slug: 'ar-condicionado-e-refrigeracao-em-sao-jose-dos-campos',
    title: 'Ar-condicionado e refrigeração em São José dos Campos',
    description:
      'Instalação, manutenção, conserto e higienização de ar-condicionado, infraestrutura para equipamentos e manutenção de geladeiras e freezers em São José dos Campos.',
    date: '2026-11-23',
    paragraphs: [
      'Ar-condicionado e refrigeração em São José dos Campos!',
      'A AJP Refrigeração oferece serviços de instalação, manutenção, conserto e higienização de ar-condicionado, além de infraestrutura para instalação de equipamentos.',
      'Também trabalhamos com manutenção de geladeiras e freezers, atendendo residências e estabelecimentos comerciais.',
      'Nosso atendimento abrange a região central, Zona Sul e demais bairros de São José dos Campos – SP.',
      'Conte com profissionais para cuidar dos seus equipamentos de climatização e refrigeração, com atenção e qualidade em cada serviço.',
      'Entre em contato e solicite seu orçamento!',
    ],
    image:
      'https://lh3.googleusercontent.com/p/AF1QipM8kqnudbcrOKwYchY6xWBWxQ-xMWVxiuR7we7T=w1200',
    imageAlt: 'Ar-condicionado e refrigeração da AJP Refrigeração em São José dos Campos',
    serviceSlug: 'manutencao-de-ar-condicionado',
    googlePostUrl:
      'https://local.google.com/place?id=15944358797666874442&use=posts&lpsid=CAIQACoeChxtc3BfaDp3amtBTmYwS00xcWJFVjBacXJxbjF3',
    googlePostName:
      'accounts/106010659969720766631/locations/3984262458105577973/localPosts/2684982900559378232',
  },
];

export const sortedBlogPosts = [...blogPosts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export function formatBlogDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
