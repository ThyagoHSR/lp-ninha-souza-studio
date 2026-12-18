/**
 * Textos e listas da página. Para editar um serviço, pergunta ou foto, mexa só aqui.
 */
import type { ImageMetadata } from 'astro';
import { site } from './site';
import loiroIluminado from '../assets/fotos/loiro-iluminado.jpg';
import loiroPlatinado from '../assets/fotos/loiro-platinado.jpg';
import lisoCastanho from '../assets/fotos/liso-castanho.jpg';
import lisoPretoLongo from '../assets/fotos/liso-preto-longo.jpg';
import loiroOndas from '../assets/fotos/loiro-ondas.jpg';
import penteadoTranca from '../assets/fotos/penteado-tranca.jpg';
import penteadoDetalhe from '../assets/fotos/penteado-detalhe.jpg';
import loiroCacheado from '../assets/fotos/loiro-cacheado.jpg';
import morenaRepicada from '../assets/fotos/morena-iluminada-repicada.jpg';
import loiroDourado from '../assets/fotos/loiro-dourado.jpg';
import antesCastanho from '../assets/fotos/antes-castanho.jpg';
import antesPreto from '../assets/fotos/antes-preto.jpg';
// Fotos originais enviadas pela Ninha (com autorização das clientes)
import loiroOndasFrente from '../assets/fotos/loiro-ondas-frente.jpg';
import penteadoInfantilCachos from '../assets/fotos/penteado-infantil-cachos.jpg';
import penteadoInfantilTiara from '../assets/fotos/penteado-infantil-tiara.jpg';
import penteadoInfantilSorriso from '../assets/fotos/penteado-infantil-sorriso.jpg';

// Quadros em 720 px tirados dos reels do Instagram (provisórios: trocar pelos originais em alta da Ninha)
export const fotos = {
  loiroIluminado,
  loiroPlatinado,
  loiroOndas,
  lisoCastanho,
  lisoPretoLongo,
  penteadoTranca,
  penteadoDetalhe,
  antesCastanho,
  antesPreto,
  loiroOndasFrente,
  penteadoInfantilCachos,
  penteadoInfantilTiara,
  penteadoInfantilSorriso,
};

export interface Servico {
  id: string;
  nome: string;
  categoria: 'Lisos' | 'Loiros & cor' | 'Tratamentos' | 'Penteados';
  descricao: string;
  mensagem: string; // texto pré-preenchido no WhatsApp
  cta: string; // texto do botão
}

export const servicos: Servico[] = [
  {
    id: 'progressiva',
    cta: 'Quero minha progressiva',
    nome: 'Progressiva',
    categoria: 'Lisos',
    descricao:
      'Alisamento que reduz volume e frizz e deixa os fios alinhados e brilhantes. A Ninha indica quando fazer o retoque da raiz.',
    mensagem: 'Olá, Ninha! Vim pelo site e quero saber sobre progressiva. Posso mandar uma foto do meu cabelo?',
  },
  {
    id: 'escova-bandida',
    cta: 'Quero a Escova Bandida',
    nome: 'Escova Bandida',
    categoria: 'Lisos',
    descricao:
      'A "Bandida": escova progressiva de liso intenso e muito brilho, para quem quer o cabelo bem alinhado. Feita depois da avaliação do seu fio.',
    mensagem: 'Olá, Ninha! Vim pelo site e quero saber sobre a Escova Bandida. Posso mandar uma foto do meu cabelo?',
  },
  {
    id: 'luzes-loiros',
    cta: 'Quero luzes ou loiro',
    nome: 'Luzes, mechas e loiros',
    categoria: 'Loiros & cor',
    descricao:
      'Do loiro iluminado ao platinado, passando pela morena iluminada: clareamento planejado para o seu tom e o seu histórico, com tratamento durante o processo.',
    mensagem: 'Olá, Ninha! Vim pelo site e quero fazer luzes ou ficar loira. Posso mandar uma foto do meu cabelo?',
  },
  {
    id: 'coloracao',
    cta: 'Agendar coloração',
    nome: 'Coloração',
    categoria: 'Loiros & cor',
    descricao: 'Cor uniforme, cobertura dos fios brancos e retoque de raiz no tom certo para valorizar você, com brilho.',
    mensagem: 'Olá, Ninha! Vim pelo site e quero saber sobre coloração.',
  },
  {
    id: 'botox-capilar',
    cta: 'Agendar botox capilar',
    nome: 'Botox capilar',
    categoria: 'Tratamentos',
    descricao:
      'Tratamento que nutre e sela os fios, diminuindo frizz e volume e devolvendo maciez e brilho, sem o liso da progressiva. Apesar do nome, não tem toxina botulínica.',
    mensagem: 'Olá, Ninha! Vim pelo site e quero agendar botox capilar.',
  },
  {
    id: 'cronograma-capilar',
    cta: 'Montar meu cronograma',
    nome: 'Cronograma capilar',
    categoria: 'Tratamentos',
    descricao:
      'Hidratação, nutrição e reconstrução na ordem que o seu cabelo pede, para recuperar força, maciez e brilho. Ideal para quem tem química ou usa muita chapinha.',
    mensagem: 'Olá, Ninha! Vim pelo site e quero montar um cronograma capilar.',
  },
  {
    id: 'penteados',
    cta: 'Reservar data do penteado',
    nome: 'Penteados',
    categoria: 'Penteados',
    descricao:
      'Penteados para casamentos, formaturas, 15 anos e festas, com técnica e boa fixação para acompanhar a sua comemoração. Reserve sua data com antecedência.',
    mensagem: 'Olá, Ninha! Vim pelo site e quero reservar uma data para penteado.',
  },
];

export interface FotoGaleria {
  src: ImageMetadata;
  alt: string;
  legenda: string;
  post: string; // link do post no Instagram
}

export const galeria: FotoGaleria[] = [
  {
    src: lisoCastanho,
    post: 'https://www.instagram.com/ninha_cabelereira/reel/DgOLKRjIi2f/',
    alt: 'Cabelo castanho longo, liso e brilhante depois da progressiva, visto de costas',
    legenda: 'Castanho com brilho',
  },
  {
    src: loiroCacheado,
    post: 'https://www.instagram.com/ninha_cabelereira/reel/Dg4ecvSpyzD/',
    alt: 'Cabelo cacheado com mechas loiras, visto de costas no studio',
    legenda: 'Cachos com mechas',
  },
  {
    src: loiroIluminado,
    post: 'https://www.instagram.com/ninha_cabelereira/reel/DgBZQ40I0Xj/',
    alt: 'Morena iluminada com mechas loiras e ondas modeladas, vista de costas no studio',
    legenda: 'Morena iluminada',
  },
  {
    src: loiroOndasFrente,
    post: site.instagram,
    alt: 'Loiro iluminado com mechas claras e ondas largas, visto de frente no studio',
    legenda: 'Loiro com ondas',
  },
  {
    src: penteadoTranca,
    post: 'https://www.instagram.com/ninha_cabelereira/reel/Dfw0QOzOXtZ/',
    alt: 'Penteado semipreso com trança lateral, cachos modelados e acessório prateado em cabelo preto',
    legenda: 'Penteado com trança',
  },
  {
    src: morenaRepicada,
    post: 'https://www.instagram.com/ninha_cabelereira/reel/Dg4ecvSpyzD/',
    alt: 'Corte repicado na altura dos ombros com luzes douradas, visto de lado',
    legenda: 'Repicado com luzes',
  },
  {
    src: penteadoInfantilCachos,
    post: site.instagram,
    alt: 'Penteado infantil com cachos modelados e tiara de strass, visto de lado',
    legenda: 'Cachos com tiara',
  },
  {
    src: loiroDourado,
    post: 'https://www.instagram.com/ninha_cabelereira/reel/Dg4ecvSpyzD/',
    alt: 'Cabelo loiro dourado, longo e liso, visto de costas no studio',
    legenda: 'Loiro dourado',
  },
  {
    src: penteadoInfantilSorriso,
    post: site.instagram,
    alt: 'Menina sorrindo com cachos modelados e tiara prateada, penteado para festa',
    legenda: 'Cachinhos de festa',
  },
];

export interface AntesDepois {
  titulo: string;
  antes: ImageMetadata;
  depois: ImageMetadata;
  altAntes: string;
  altDepois: string;
  post: string;
}

export const antesDepois: AntesDepois[] = [
  {
    titulo: 'Progressiva em cabelo castanho',
    antes: antesCastanho,
    depois: lisoCastanho,
    altAntes: 'Antes: cabelo castanho crespo, com muito volume e frizz',
    altDepois: 'Depois: o mesmo cabelo castanho liso, alinhado e brilhante',
    post: 'https://www.instagram.com/ninha_cabelereira/reel/DgOLKRjIi2f/',
  },
  {
    titulo: 'Alisamento em cabelo preto',
    antes: antesPreto,
    depois: lisoPretoLongo,
    altAntes: 'Antes: cabelo preto ondulado, armado e com frizz',
    altDepois: 'Depois: o mesmo cabelo preto liso, longo e alinhado',
    post: 'https://www.instagram.com/ninha_cabelereira/reel/Dgco-A5xoME/',
  },
];

export interface Pergunta {
  pergunta: string;
  resposta: string;
}

const vizinhos = site.bairrosAtendidos.slice(1);

export const perguntas: Pergunta[] = [
  {
    pergunta: 'Como faço para agendar?',
    resposta:
      `É tudo pelo WhatsApp ${site.telefoneExibicao}. Conte qual serviço você quer e, se puder, mande uma foto do seu cabelo como ele está hoje. A Ninha indica o melhor caminho e combina o seu horário.`,
  },
  {
    pergunta: 'Quanto custa?',
    resposta:
      'O valor depende do comprimento, do volume e do histórico do seu cabelo. Mande uma foto pelo WhatsApp, conte o que já fez no cabelo e receba um orçamento sem compromisso, confirmado na avaliação.',
  },
  {
    pergunta: 'Quanto tempo dura a progressiva?',
    resposta:
      'Depende do produto, do seu tipo de cabelo e dos cuidados em casa. Com o tempo a raiz natural cresce e, conforme o produto, o efeito pode suavizar com as lavagens. Na avaliação, a Ninha diz quanto tempo esperar e quando retocar.',
  },
  {
    pergunta: 'A progressiva tem formol?',
    resposta:
      'No Brasil, o formol é proibido como alisante: a Anvisa só permite o uso como conservante, em concentração de até 0,2%. Alisantes precisam ser registrados e usar apenas ativos aprovados. Na dúvida, peça para ver a embalagem do produto.',
  },
  {
    pergunta: 'Posso fazer progressiva em cabelo loiro ou com luzes?',
    resposta:
      'Muitas vezes sim, mas depende da saúde do fio. Cabelo descolorido é mais sensível, por isso a Ninha avalia antes e, se for preciso, faz teste de mecha ou indica um tratamento primeiro.',
  },
  {
    pergunta: 'Qual a diferença entre botox capilar e progressiva?',
    resposta:
      'O botox capilar é um tratamento: nutre, reduz frizz e volume e dá brilho, mas não alisa como a progressiva e dura menos. A progressiva é um alisamento e o efeito dura mais. Na avaliação, a Ninha indica o melhor para o seu objetivo.',
  },
  {
    pergunta: 'O que é a Escova Bandida?',
    resposta:
      '"Bandida" é o nome de uma linha de escova progressiva conhecida pelo liso intenso e pelo brilho. Não é uma técnica à parte: o que faz diferença é a avaliação do fio e um produto regularizado na Anvisa.',
  },
  {
    pergunta: 'Quais os cuidados depois da química?',
    resposta:
      'Respeite o prazo para lavar indicado para o produto, use shampoo suave para cabelos com química, passe protetor térmico antes do secador ou da chapinha e mantenha hidratação e nutrição em dia. O cronograma capilar ajuda muito.',
  },
  {
    pergunta: 'Onde fica o studio?',
    resposta:
      `${site.endereco.rua ? `Na ${site.endereco.rua}, em ${site.endereco.bairro}` : `Em ${site.endereco.bairro}`}, na Zona Norte do Recife, pertinho de quem mora em ${vizinhos.slice(0, -1).join(', ')} e ${vizinhos.at(-1)}. ${
        site.endereco.rua ? 'A rota para o Google Maps e o Waze está logo abaixo, em Contato.' : 'O endereço completo é enviado na confirmação do horário.'
      }`,
  },
];
