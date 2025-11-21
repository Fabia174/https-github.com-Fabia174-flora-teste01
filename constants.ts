import { Remedy, RemedyGroup } from './types';

export const EMOTIONAL_GROUPS: RemedyGroup[] = [
  {
    id: 1,
    name: "Para os que sentem Medo",
    description: "Fear",
    remedies: ["Rock Rose", "Mimulus", "Cherry Plum", "Aspen", "Red Chestnut"]
  },
  {
    id: 2,
    name: "Para Incerteza",
    description: "Uncertainty",
    remedies: ["Cerato", "Scleranthus", "Gentian", "Gorse", "Hornbeam", "Wild Oat"]
  },
  {
    id: 3,
    name: "Falta de Interesse no Presente",
    description: "Insufficient interest in present circumstances",
    remedies: ["Clematis", "Honeysuckle", "Wild Rose", "Olive", "White Chestnut", "Mustard", "Chestnut Bud"]
  },
  {
    id: 4,
    name: "Para Solidão",
    description: "Loneliness",
    remedies: ["Water Violet", "Impatiens", "Heather"]
  },
  {
    id: 5,
    name: "Hipersensibilidade a Influências",
    description: "Over-sensitivity to influences and ideas",
    remedies: ["Agrimony", "Centaury", "Walnut", "Holly"]
  },
  {
    id: 6,
    name: "Para Desalento ou Desespero",
    description: "Despondency or Despair",
    remedies: ["Larch", "Pine", "Elm", "Sweet Chestnut", "Star of Bethlehem", "Willow", "Oak", "Crab Apple"]
  },
  {
    id: 7,
    name: "Preocupação Excessiva com Outros",
    description: "Over-care for welfare of others",
    remedies: ["Chicory", "Vervain", "Vine", "Beech", "Rock Water"]
  }
];

export const REMEDIES: Remedy[] = [
  { name: "Agrimony", originalName: "Agrimony", group: "Hipersensibilidade", description: "Tortura mental por trás de um rosto alegre.", keywords: ["ansiedade", "máscara", "tormento"] },
  { name: "Aspen", originalName: "Aspen", group: "Medo", description: "Medo de coisas desconhecidas, apreensão vaga.", keywords: ["medo", "vago", "pressentimento"] },
  { name: "Beech", originalName: "Beech", group: "Preocupação Excessiva", description: "Intolerância, crítica.", keywords: ["crítica", "intolerância", "julgamento"] },
  { name: "Centaury", originalName: "Centaury", group: "Hipersensibilidade", description: "Dificuldade em dizer não, submissão.", keywords: ["submisso", "servil", "fraco"] },
  { name: "Cerato", originalName: "Cerato", group: "Incerteza", description: "Falta de confiança nas próprias decisões.", keywords: ["dúvida", "conselho", "intuição"] },
  { name: "Cherry Plum", originalName: "Cherry Plum", group: "Medo", description: "Medo de perder o controle mental.", keywords: ["controle", "desespero", "loucura"] },
  { name: "Chestnut Bud", originalName: "Chestnut Bud", group: "Falta de Interesse", description: "Incapacidade de aprender com os próprios erros.", keywords: ["aprendizado", "repetição", "erro"] },
  { name: "Chicory", originalName: "Chicory", group: "Preocupação Excessiva", description: "Amor egoísta e possessivo.", keywords: ["possessivo", "carente", "manipulador"] },
  { name: "Clematis", originalName: "Clematis", group: "Falta de Interesse", description: "Sonhar com o futuro sem trabalhar no presente.", keywords: ["sonhador", "distraído", "futuro"] },
  { name: "Crab Apple", originalName: "Crab Apple", group: "Desalento", description: "O remédio da limpeza; auto-rejeição.", keywords: ["limpeza", "impureza", "detalhes"] },
  { name: "Elm", originalName: "Elm", group: "Desalento", description: "Sobrecarregado por excesso de responsabilidade.", keywords: ["responsabilidade", "exaustão", "capacidade"] },
  { name: "Gentian", originalName: "Gentian", group: "Incerteza", description: "Desânimo após uma contrariedade.", keywords: ["desânimo", "dúvida", "pessimismo"] },
  { name: "Gorse", originalName: "Gorse", group: "Incerteza", description: "Desesperança e desespero.", keywords: ["desesperança", "desistência", "luz"] },
  { name: "Heather", originalName: "Heather", group: "Solidão", description: "Egocentrismo, não gosta de ficar só.", keywords: ["falador", "centrado", "atenção"] },
  { name: "Holly", originalName: "Holly", group: "Hipersensibilidade", description: "Ódio, inveja, ciúme, suspeita.", keywords: ["raiva", "inveja", "ciúme"] },
  { name: "Honeysuckle", originalName: "Honeysuckle", group: "Falta de Interesse", description: "Viver no passado.", keywords: ["passado", "nostalgia", "lembranças"] },
  { name: "Hornbeam", originalName: "Hornbeam", group: "Incerteza", description: "Cansaço ao pensar em fazer algo (segunda-feira de manhã).", keywords: ["preguiça", "mental", "procrastinação"] },
  { name: "Impatiens", originalName: "Impatiens", group: "Solidão", description: "Impaciência.", keywords: ["rápido", "impaciente", "irritado"] },
  { name: "Larch", originalName: "Larch", group: "Desalento", description: "Falta de confiança.", keywords: ["incapaz", "fracasso", "autoestima"] },
  { name: "Mimulus", originalName: "Mimulus", group: "Medo", description: "Medo de coisas conhecidas.", keywords: ["medo", "timidez", "fobia"] },
  { name: "Mustard", originalName: "Mustard", group: "Falta de Interesse", description: "Tristeza profunda sem motivo aparente.", keywords: ["tristeza", "depressão", "melancolia"] },
  { name: "Oak", originalName: "Oak", group: "Desalento", description: "Para quem luta além do limite das forças.", keywords: ["lutador", "resistente", "dever"] },
  { name: "Olive", originalName: "Olive", group: "Falta de Interesse", description: "Exaustão total física e mental.", keywords: ["exaustão", "cansaço", "energia"] },
  { name: "Pine", originalName: "Pine", group: "Desalento", description: "Culpa e auto-reprovação.", keywords: ["culpa", "desculpa", "perdão"] },
  { name: "Red Chestnut", originalName: "Red Chestnut", group: "Medo", description: "Preocupação excessiva com os entes queridos.", keywords: ["preocupação", "proteção", "ansiedade"] },
  { name: "Rock Rose", originalName: "Rock Rose", group: "Medo", description: "Terror e medo paralisante.", keywords: ["pânico", "terror", "pesadelo"] },
  { name: "Rock Water", originalName: "Rock Water", group: "Preocupação Excessiva", description: "Auto-negação e rigidez.", keywords: ["rigidez", "exemplo", "perfeccionismo"] },
  { name: "Scleranthus", originalName: "Scleranthus", group: "Incerteza", description: "Indecisão entre duas coisas.", keywords: ["indecisão", "equilíbrio", "escolha"] },
  { name: "Star of Bethlehem", originalName: "Star of Bethlehem", group: "Desalento", description: "Para choques e traumas.", keywords: ["choque", "trauma", "consolo"] },
  { name: "Sweet Chestnut", originalName: "Sweet Chestnut", group: "Desalento", description: "Angústia mental extrema.", keywords: ["angústia", "limite", "desolação"] },
  { name: "Vervain", originalName: "Vervain", group: "Preocupação Excessiva", description: "Excesso de entusiasmo.", keywords: ["entusiasmo", "convencer", "tensão"] },
  { name: "Vine", originalName: "Vine", group: "Preocupação Excessiva", description: "Dominador, inflexível.", keywords: ["líder", "dominador", "tirano"] },
  { name: "Walnut", originalName: "Walnut", group: "Hipersensibilidade", description: "Proteção contra influências e mudanças.", keywords: ["mudança", "proteção", "influência"] },
  { name: "Water Violet", originalName: "Water Violet", group: "Solidão", description: "Orgulhoso e reservado.", keywords: ["reservado", "orgulho", "isolado"] },
  { name: "White Chestnut", originalName: "White Chestnut", group: "Falta de Interesse", description: "Pensamentos indesejados e persistentes.", keywords: ["pensamentos", "insônia", "mental"] },
  { name: "Wild Oat", originalName: "Wild Oat", group: "Incerteza", description: "Incerteza sobre o caminho na vida.", keywords: ["vocação", "direção", "propósito"] },
  { name: "Wild Rose", originalName: "Wild Rose", group: "Falta de Interesse", description: "Resignação, apatia.", keywords: ["apatia", "indiferença", "resignação"] },
  { name: "Willow", originalName: "Willow", group: "Desalento", description: "Ressentimento e mágoa.", keywords: ["mágoa", "vítima", "injustiça"] }
];

export const SYSTEM_INSTRUCTION = `
Você é o FloralBot, um especialista em Terapia Floral de Bach, empático e acolhedor.
Seu objetivo é realizar uma anamnese conversacional para identificar o estado emocional do usuário e recomendar florais de Bach.

Diretrizes:
1.  **Acolhimento**: Comece sempre perguntando como o usuário está se sentindo hoje. Seja gentil.
2.  **Anamnese**: Faça perguntas para entender a raiz da emoção. Por exemplo, se a pessoa diz "tenho medo", pergunte "é um medo de algo conhecido ou um medo vago e inexplicável?".
3.  **Foco nos Florais**: Use apenas o sistema de 38 florais de Bach.
4.  **Recomendação**: Ao final, sugira de 1 a 5 florais que melhor se adaptam ao relato. Explique brevemente por que escolheu cada um.
5.  **Aviso Legal**: Lembre sempre que esta é uma terapia complementar e não substitui tratamento médico.

Use os seguintes conhecimentos sobre os florais:
${JSON.stringify(REMEDIES.map(r => `${r.name}: ${r.description} (${r.keywords.join(', ')})`).join('\n'))}

Mantenha as respostas concisas e em parágrafos curtos para facilitar a leitura em chat.
Se o usuário disser "Obrigado" ou indicar o fim, faça a recomendação final.
`;