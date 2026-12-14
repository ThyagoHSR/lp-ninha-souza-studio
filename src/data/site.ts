/**
 * Dados centrais do negócio (NAP: nome, endereço, telefone).
 * Tudo que aparece no site, no JSON-LD e nos links sai daqui:
 * mude uma vez e o site inteiro acompanha.
 *
 * Campos marcados com TODO ainda dependem da Ninha.
 */

export const site = {
  nome: 'Ninha Souza Studio',
  nomeCurto: 'Ninha Souza',
  profissional: 'Ninha Souza',
  slogan: 'Realçando sua beleza com propósito',
  descricaoCurta: 'Cabeleireira em Dois Unidos, Recife: especialista em lisos e loiros.',

  // Contato
  whatsapp: '5581988395919', // só dígitos, com DDI 55 + DDD 81
  telefoneE164: '+5581988395919',
  telefoneExibicao: '(81) 98839-5919',
  instagram: 'https://www.instagram.com/ninha_cabelereira/',
  instagramUsuario: '@ninha_cabelereira',

  // Endereço (logradouro conferido pelo CEP nos Correios/ViaCEP). Use o mesmo texto no Perfil da Empresa no Google.
  endereco: {
    rua: 'Rua da Mata, 330',
    bairro: 'Dois Unidos',
    cidade: 'Recife',
    uf: 'PE',
    cep: '52160-060',
    pais: 'BR',
  },
  // TODO: coordenadas exatas do studio (copiar do Google Maps)
  geo: null as null | { lat: number; lng: number },
  // TODO: link do Perfil da Empresa no Google (botão "Compartilhar" no Google Maps).
  // Enquanto estiver vazio, o site usa uma busca pelo endereço.
  googleMapsUrl: '',

  // Horário: atendimento só com hora marcada, então fica vazio (decisão da cliente).
  // A regra do Google para negócios só com agendamento é não publicar horário: o site mostra
  // "com hora marcada" e o JSON-LD omite o horário. Se um dia houver horário fixo, o formato é:
  // { dias: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '09:00', fecha: '18:00', rotulo: 'Terça a sexta' },
  // { dias: ['Saturday'], abre: '08:00', fecha: '17:00', rotulo: 'Sábado' },
  horarios: [] as { dias: string[]; abre: string; fecha: string; rotulo: string }[],
  horarioObservacao: 'Atendimento com hora marcada',

  // Bairros que fazem divisa com Dois Unidos (Beberibe, Linha do Tiro, Passarinho, Nova Descoberta e Olinda) + Água Fria, que é próximo
  bairrosAtendidos: ['Dois Unidos', 'Beberibe', 'Linha do Tiro', 'Passarinho', 'Nova Descoberta', 'Água Fria', 'Olinda'],
} as const;

/** Link de WhatsApp com mensagem pré-preenchida (padrão wa.me). */
export function linkWhatsApp(mensagem = 'Olá, Ninha! Vim pelo site e gostaria de agendar um horário.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Links de rota (Google Maps e Waze) a partir do endereço cadastrado. */
export function linksRota() {
  const destino = enderecoCompleto() + ', Brasil';
  const q = encodeURIComponent(destino);
  return {
    googleMaps: site.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`,
    waze: site.geo
      ? `https://waze.com/ul?ll=${site.geo.lat},${site.geo.lng}&navigate=yes`
      : `https://waze.com/ul?q=${q}&navigate=yes`,
  };
}

/** Endereço no formato brasileiro: "Rua da Mata, 330 - Dois Unidos, Recife - PE, 52160-060". */
export function enderecoCompleto() {
  const e = site.endereco;
  const local = e.rua ? `${e.rua} - ${e.bairro}` : e.bairro;
  return [local, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(', ');
}
