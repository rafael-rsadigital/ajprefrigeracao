export const company = {
  name: 'A. J. P. Refrigeração',
  shortName: 'AJP Refrigeração',
  url: 'https://www.ajprefrigeracao.com.br',
  cnpj: '46.046.700/0001-18',
  city: 'São José dos Campos',
  state: 'SP',
  regionLabel: 'São José dos Campos e região',
  phonePrimary: '(12) 99617-5371',
  phoneSecondary: '(12) 98851-7684',
  whatsappPrimary: '5512996175371',
  whatsappSecondary: '5512988517684',
  instagramUrl: 'https://www.instagram.com/ajp_refrigeracao/',
  instagramHandle: '@ajp_refrigeracao',
} as const;

export const navItems = [
  { label: 'Início', href: '/' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Área de atendimento', href: '/area-de-atendimento/' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contato', href: '/#contato' },
] as const;

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  seoDescription: string;
  description: string;
  icon: string;
  accent: 'green' | 'blue' | 'yellow';
  image?: { src: string; alt: string };
  problems: string[];
  highlights: string[];
  faqs: { question: string; answer: string }[];
  whatsappMessage: string;
};

export const services: Service[] = [
  {
    slug: 'instalacao-de-ar-condicionado',
    title: 'Instalação de ar-condicionado',
    shortTitle: 'Instalação',
    eyebrow: 'Ar-condicionado',
    summary: 'Instalação de ar-condicionado em São José dos Campos e região.',
    seoDescription: 'Instalação de ar-condicionado split em residências e comércios de São José dos Campos. Informe modelo, BTUs e bairro e peça atendimento pelo WhatsApp.',
    description: 'A A. J. P. Refrigeração realiza instalação de ar-condicionado em São José dos Campos e região. Para consultar o serviço, informe pelo WhatsApp a marca e o modelo do aparelho, sua capacidade em BTUs, o endereço do local e se já existe infraestrutura para instalação.',
    icon: '↗',
    accent: 'green',
    image: { src: '/images/instalacao-ar-condicionado-apartamento.jpg', alt: 'Instalação de ar-condicionado em apartamento' },
    problems: ['Compra de um aparelho novo para quarto, sala, escritório ou comércio', 'Instalação de um equipamento que ainda não está em uso', 'Substituição do aparelho antigo ou mudança de local', 'Instalação em apartamento, com condensadora em sacada ou área técnica', 'Mais de um aparelho no mesmo imóvel ou empresa'],
    highlights: ['Instalação de ar-condicionado'],
    faqs: [
      { question: 'A A. J. P. Refrigeração instala ar-condicionado split?', answer: 'Envie pelo WhatsApp o modelo do aparelho e o local da instalação para confirmar a disponibilidade do serviço.' },
      { question: 'O que preciso informar para solicitar a instalação?', answer: 'Informe a marca, o modelo, a capacidade em BTUs, o bairro e se o local já possui infraestrutura para instalação.' },
      { question: 'A instalação é feita em residências e comércios?', answer: 'Informe se a instalação será residencial ou comercial para confirmar a disponibilidade e os detalhes do serviço.' },
    ],
    whatsappMessage: 'Olá! Acessei o site da A. J. P. Refrigeração e gostaria de solicitar informações sobre instalação de ar-condicionado.',
  },
  {
    slug: 'manutencao-de-ar-condicionado',
    title: 'Manutenção de ar-condicionado',
    shortTitle: 'Manutenção',
    eyebrow: 'Ar-condicionado',
    summary: 'Manutenção de ar-condicionado em São José dos Campos e região.',
    seoDescription: 'Manutenção preventiva e corretiva de ar-condicionado em São José dos Campos. Aparelho com ruído ou sem climatizar? Solicite avaliação pelo WhatsApp.',
    description: 'A manutenção de ar-condicionado permite avaliar falhas e alterações no funcionamento do equipamento. A A. J. P. Refrigeração atende em São José dos Campos e região. Ao solicitar uma avaliação, descreva o problema, informe a marca e o modelo e diga há quanto tempo o aparelho apresenta o sintoma.',
    icon: '◌',
    accent: 'blue',
    image: { src: '/images/ar-condicionado-lg.jpg', alt: 'Equipamento de ar-condicionado instalado' },
    problems: ['Ar-condicionado que não liga ou desliga sozinho', 'Equipamento que apresenta ruídos, vibração ou falhas', 'Aparelho que não climatiza como antes', 'Manutenção preventiva antes do período de maior uso', 'Condensadora exposta ao sol e à chuva precisando de avaliação'],
    highlights: ['Manutenção de ar-condicionado', 'Manutenção preventiva e corretiva'],
    faqs: [
      { question: 'Quando devo chamar um técnico para manutenção?', answer: 'Quando o aparelho deixa de funcionar, apresenta ruídos incomuns ou não climatiza como antes, vale solicitar uma avaliação.' },
      { question: 'A manutenção pode ser preventiva?', answer: 'Sim. A manutenção preventiva também faz parte dos serviços. Entre em contato para informar o equipamento e consultar a disponibilidade.' },
      { question: 'Como solicitar manutenção?', answer: 'Envie uma mensagem pelo WhatsApp com o modelo do aparelho, o que está acontecendo e o bairro onde será realizado o serviço.' },
    ],
    whatsappMessage: 'Olá! Acessei o site da A. J. P. Refrigeração e gostaria de solicitar informações sobre manutenção de ar-condicionado.',
  },
  {
    slug: 'higienizacao-de-ar-condicionado',
    title: 'Higienização de ar-condicionado',
    shortTitle: 'Higienização',
    eyebrow: 'Ar-condicionado',
    summary: 'Limpeza e higienização de ar-condicionado em São José dos Campos e região.',
    seoDescription: 'Higienização e limpeza de ar-condicionado em São José dos Campos, além dos filtros. Consulte a necessidade do seu aparelho pelo WhatsApp.',
    description: 'A higienização de ar-condicionado é voltada à limpeza do equipamento e de seus componentes, conforme o tipo de aparelho e a necessidade identificada. A A. J. P. Refrigeração realiza o serviço em São José dos Campos e região. Informe pelo WhatsApp o modelo do aparelho e o local onde está instalado.',
    icon: '✦',
    accent: 'yellow',
    image: { src: '/images/higienizacao-de-ar-condicionado.jpg', alt: 'Serviço de higienização de ar-condicionado' },
    problems: ['Filtros e partes acessíveis com acúmulo de sujeira', 'Limpeza periódica do equipamento de uso frequente', 'Aparelho instalado em comércio, clínica ou escritório', 'Equipamento que ficou muito tempo sem limpeza interna'],
    highlights: ['Higienização de ar-condicionado', 'Limpeza de equipamentos'],
    faqs: [
      { question: 'Com que frequência devo higienizar o ar-condicionado?', answer: 'A frequência varia conforme o uso, o ambiente e as orientações do fabricante. A limpeza dos filtros deve seguir o manual do equipamento; para a higienização completa, consulte um técnico sobre a necessidade do aparelho.' },
      { question: 'Higienização e manutenção são a mesma coisa?', answer: 'Não. A higienização é voltada à limpeza do equipamento. A manutenção avalia o funcionamento e possíveis falhas.' },
      { question: 'A A. J. P. Refrigeração faz limpeza de ar-condicionado?', answer: 'Sim. A empresa realiza limpeza e higienização de ar-condicionado em São José dos Campos e região.' },
    ],
    whatsappMessage: 'Olá! Acessei o site da A. J. P. Refrigeração e gostaria de solicitar informações sobre higienização de ar-condicionado.',
  },
  {
    slug: 'conserto-de-geladeira-e-freezer',
    title: 'Conserto de geladeira e freezer',
    shortTitle: 'Geladeira e freezer',
    eyebrow: 'Refrigeração',
    summary: 'Conserto de geladeiras e freezers em São José dos Campos e região.',
    seoDescription: 'Conserto de geladeira e freezer em São José dos Campos. Equipamento sem refrigerar ou sem congelar? Informe marca, modelo e defeito pelo WhatsApp.',
    description: 'Geladeiras e freezers que não refrigeram ou congelam corretamente, apresentam ruídos ou deixam de ligar precisam de avaliação técnica. A A. J. P. Refrigeração realiza conserto desses equipamentos em São José dos Campos e região. Ao entrar em contato, informe o tipo de aparelho, a marca, o modelo e o defeito observado.',
    icon: '▣',
    accent: 'blue',
    image: { src: '/images/freezer-e-geladeira.png', alt: 'Geladeira e freezer para serviço de refrigeração' },
    problems: ['Geladeira que não está refrigerando os alimentos', 'Freezer que não está congelando corretamente', 'Equipamento que parou de funcionar ou apresenta ruídos', 'Aparelho de comércio que não pode ficar parado'],
    highlights: ['Conserto de geladeiras', 'Conserto de freezers'],
    faqs: [
      { question: 'A A. J. P. Refrigeração conserta geladeiras?', answer: 'Sim. A A. J. P. Refrigeração realiza conserto de geladeiras em São José dos Campos e região. Envie a marca, o modelo e uma descrição do defeito para consultar o atendimento.' },
      { question: 'A empresa também conserta freezers?', answer: 'Sim. O conserto de freezers também faz parte dos serviços. Informe o tipo, a marca, o modelo e o defeito apresentado ao entrar em contato.' },
      { question: 'Quais informações devo enviar antes de solicitar o conserto?', answer: 'Informe se é geladeira ou freezer, a marca, o modelo, o que está acontecendo e o bairro. Uma foto da etiqueta de identificação pode ajudar a reconhecer o equipamento.' },
    ],
    whatsappMessage: 'Olá! Acessei o site da A. J. P. Refrigeração e gostaria de informações sobre conserto de geladeira ou freezer.',
  },
  {
    slug: 'conserto-de-ar-condicionado',
    title: 'Conserto de ar-condicionado',
    shortTitle: 'Conserto de ar-condicionado',
    eyebrow: 'Ar-condicionado',
    summary: 'Conserto de ar-condicionado em São José dos Campos e região, com avaliação da falha antes do reparo.',
    seoDescription: 'Conserto de ar-condicionado em São José dos Campos. Aparelho que não liga, faz ruído ou parou de climatizar? Descreva o sintoma e peça avaliação pelo WhatsApp.',
    description: 'Ar-condicionado que não liga, apresenta ruído, desliga sozinho ou parou de climatizar como antes precisa de avaliação técnica. A A. J. P. Refrigeração faz conserto de ar-condicionado em São José dos Campos e região, avaliando a falha do equipamento antes de indicar o reparo, para o cliente entender o que aconteceu com o aparelho. Ao chamar, informe a marca e o modelo, descreva o sintoma e diga há quanto tempo o problema aparece.',
    icon: '✚',
    accent: 'green',
    image: { src: '/images/ar-condicionado-preto-split.jpg', alt: 'Ar-condicionado split instalado em parede' },
    problems: ['Ar-condicionado que não liga', 'Aparelho que liga, mas não climatiza', 'Ruído, vibração ou desligamento sozinho', 'Equipamento de loja, clínica ou escritório parado', 'Falha depois de queda de energia ou mudança de local'],
    highlights: ['Conserto de ar-condicionado', 'Avaliação da falha antes do reparo'],
    faqs: [
      { question: 'Vocês consertam ar-condicionado em São José dos Campos?', answer: 'Sim. A A. J. P. Refrigeração faz conserto de ar-condicionado em São José dos Campos e região. Descreva o sintoma pelo WhatsApp para consultar o atendimento.' },
      { question: 'O que devo informar ao pedir o conserto?', answer: 'Informe a marca, o modelo, o que está acontecendo com o aparelho, há quanto tempo o problema aparece e o bairro onde ele está instalado.' },
      { question: 'Conserto e manutenção são a mesma coisa?', answer: 'O conserto trata uma falha que já apareceu. A manutenção preventiva avalia o funcionamento do equipamento para conservar o aparelho e evitar problemas.' },
    ],
    whatsappMessage: 'Olá! Acessei o site da A. J. P. Refrigeração e gostaria de informações sobre conserto de ar-condicionado.',
  },
  {
    slug: 'infraestrutura-para-ar-condicionado',
    title: 'Infraestrutura para ar-condicionado',
    shortTitle: 'Infraestrutura',
    eyebrow: 'Ar-condicionado',
    summary: 'Preparação de infraestrutura para ar-condicionado em obra ou reforma em São José dos Campos e região.',
    seoDescription: 'Infraestrutura para ar-condicionado em obra ou reforma em São José dos Campos: pontos e tubulações preparados antes do acabamento. Consulte pelo WhatsApp.',
    description: 'Quem está em obra ou reforma em São José dos Campos e pretende climatizar o ambiente depois ganha tempo preparando a infraestrutura do ar-condicionado antes do acabamento. A A. J. P. Refrigeração faz a preparação dos pontos e tubulações conforme as características do ambiente, evitando quebra de parede e retrabalho quando o aparelho for instalado. Vale planejar antes do acabamento, principalmente em apartamentos e ambientes comerciais.',
    icon: '⌂',
    accent: 'yellow',
    image: { src: '/images/infra-estrutura-ar-condicionado.jpg', alt: 'Infraestrutura preparada para instalação de ar-condicionado' },
    problems: ['Obra ou reforma com climatização prevista para depois', 'Apartamento em construção ou em reforma', 'Ambiente comercial que receberá ar-condicionado', 'Ponto de ar-condicionado a preparar antes do acabamento'],
    highlights: ['Infraestrutura para ar-condicionado', 'Pontos e tubulações em obra ou reforma'],
    faqs: [
      { question: 'Quando preparar a infraestrutura do ar-condicionado?', answer: 'O ideal é durante a obra ou reforma, antes do acabamento das paredes, para evitar quebra e retrabalho na instalação do aparelho.' },
      { question: 'Vocês fazem infraestrutura em apartamento?', answer: 'Informe o tipo de imóvel, o bairro e quantos ambientes serão climatizados para confirmar a disponibilidade e os detalhes do serviço.' },
      { question: 'Depois da infraestrutura, vocês instalam o aparelho?', answer: 'Sim. A instalação de ar-condicionado também faz parte dos serviços da A. J. P. Refrigeração em São José dos Campos e região.' },
    ],
    whatsappMessage: 'Olá! Acessei o site da A. J. P. Refrigeração e gostaria de informações sobre infraestrutura para ar-condicionado.',
  },
];

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service])) as Record<string, Service>;

// Avaliações reais do Perfil da Empresa, lidas pelo sistema da RSA Digital em 29/12/2026.
// Nota 5,0 com 6 avaliações. Ao entrar avaliação nova, atualizar esta lista com nome, data, texto e foto de quem avaliou.
export const googleReviews = [
  { author: 'Everaldo Gomes', date: '2026-12-15', photoUrl: 'https://lh3.googleusercontent.com/a/ACg8ocI7F8p0fV4O445Ws5kMU2DI8M5dN066b9lG4mO1yW_NQUBR2A=s120-c-rp-mo-br100', text: 'Empresa confiável, comprometida com agendamento e horário, excelente preço e profissionais qualificados.' },
  { author: 'Kleider Oliveira Rocha', date: '2026-12-03', photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjXvoCcXXeUgKXJncdSU1icnRXYpHntJ0C68DlrbkLWpjcyGZ48=s120-c-rp-mo-br100', text: 'Excelente serviço e atendimento da família Wellington!!! Recomendo muito!! Tiraram os fantasmas do ar condicionado alem de efetuarem uma limpeza caprichosa nas maquinas!!! Deram solução!! Parabéns a equipe e muito sucesso!!' },
  { author: 'Alex Ricardo dos Santos', date: '2026-11-27', photoUrl: 'https://lh3.googleusercontent.com/a/ACg8ocLvzWVbS7eMPuo9zGa2Mcy7vdviJjMZgSNU3LjR8dzGAFmA8g=s120-c-rp-mo-br100', text: 'Trabalho excelente, muito bom profissional, entrega seu trabalho bem feito.' },
  { author: 'Maria Aparecida Santana', date: '2026-11-25', photoUrl: 'https://lh3.googleusercontent.com/a/ACg8ocLb-HCWx0DAV8s_RWgoJjQ5T1jN-_qTXcRjomoYCcDhMkL7lQ=s120-c-rp-mo-br100', text: 'Olá boa noite!!! Eu tenho uma pequena loja de conveniência e num final de semana prolongado um dos ar deu problema, foi difícil encontrar um profissional que pudesse nos atender. Depois de muita procura um resolveu vir ver o problema identificou tirou a falou que tinha queimado a placa e pra arrumar só comprando uma placa nova caríssima. Só que no desespero já tínhamos ligando para a empresa AJP Refrigeração, eles já prestavam na clínica da minha nora. O outro profissional deixou a peça e saiu eles chegaram explicamos no desespero a gente para um outro profissional contamos o que o outro falou. Eles falaram que tinha problema mais se a gente quisesse eles dariam uma olhada, aceitamos e foi uma benção realmente a placa queimada mais ele falou vocês confiar e quiserem eu tenho um amigo faz reparo nessas placas quem sabe tem conserto. Foram como anjos pra nós. Resolveu o nosso problema pela metade do valor de comprar uma placa. Somos clientes a mais de 3 anos. Trabalho sério. Deus abençoe!!!' },
  { author: 'Winston Fontes', date: '2026-11-25', photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjWdzraCUkM5-mFu798k6jsF6qxnSvdLRK88zn7XifAfYIbpoXFVJw=s120-c-rp-mo-ba12-br100', text: 'Excelente serviço. Honestos, justos e competentes. Já fiz vários serviços diferentes com eles, todos muito bem executados. Recomendo a empresa.' },
  { author: 'Cristiane Pagliuco', date: '2026-11-25', photoUrl: 'https://lh3.googleusercontent.com/a/ACg8ocKdSPVS98vO5FJtnqR6lPh76nGWLIPe1qC-HP1gRXNAR0CMzQ=s120-c-rp-mo-br100', text: 'Os profissionais da empresa foram excelentes. Fizeram a instalação de um ar condicionado novo, a partir de uma instalação antiga q eu tinha. Apesar do serviço ser complicado foram super profissionais e o novo ar esta funcionando perfeitamente.' },
] as const;

export const googleProfileUrl = 'https://maps.app.goo.gl/5e4QZ7EFmxRY7Y5H7';

export const regions = [
  {
    label: 'Zona Sul',
    places: ['Jardim Satélite', 'Bosque dos Eucaliptos', 'Parque Industrial', 'Jardim Oriente', 'Campo dos Alemães', 'Jardim Morumbi', 'Parque Interlagos'],
  },
  {
    label: 'Zona Norte',
    places: ['Santana', 'Alto da Ponte', 'Jardim Telespark', 'Vila Paiva', 'Altos de Santana'],
  },
  {
    label: 'Região Central',
    places: ['Centro', 'Vila Ema', 'Jardim Esplanada', 'São Dimas', 'Jardim Apolo', 'Jardim Paulista'],
  },
  {
    label: 'Região Oeste',
    places: ['Jardim Aquarius', 'Urbanova', 'Jardim das Indústrias', 'Jardim Colinas'],
  },
  {
    label: 'Região Leste',
    places: ['Vista Verde', 'Novo Horizonte', 'Eugênio de Melo', 'Jardim São Vicente', 'Jardim Motorama'],
  },
] as const;

export const homepageFaqs = [
  { question: 'A A. J. P. Refrigeração instala ar-condicionado?', answer: 'Sim. A empresa realiza instalação de ar-condicionado em São José dos Campos e região. Informe o modelo do aparelho e o bairro pelo WhatsApp.' },
  { question: 'A empresa faz manutenção e higienização?', answer: 'Sim. A A. J. P. Refrigeração trabalha com manutenção e higienização de ar-condicionado.' },
  { question: 'Vocês consertam ar-condicionado?', answer: 'Sim. A empresa faz conserto de ar-condicionado em São José dos Campos e região, avaliando a falha antes de indicar o reparo.' },
  { question: 'Fazem infraestrutura para ar-condicionado em obra?', answer: 'Sim. A preparação de pontos e tubulações em obra ou reforma faz parte dos serviços. Informe o tipo de imóvel e o bairro pelo WhatsApp.' },
  { question: 'Vocês consertam geladeiras e freezers?', answer: 'Sim. A empresa realiza conserto de geladeiras e freezers em São José dos Campos e região.' },
  { question: 'Quais bairros são atendidos?', answer: 'A atuação é voltada a São José dos Campos e região. Consulte a disponibilidade para o seu bairro pelo WhatsApp.' },
  { question: 'Como pedir atendimento?', answer: 'Escolha um dos números de WhatsApp, informe o serviço que procura e descreva o equipamento e o bairro.' },
];

export function whatsAppUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
