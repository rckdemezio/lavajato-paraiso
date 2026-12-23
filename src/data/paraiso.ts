/** Dias em inglês para o schema.org. A apresentação deriva dos mesmos horários. */
const hours = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "07:00",
  closes: "16:00",
} as const;

function formatHour(time: string) {
  const [hour, minutes] = time.split(":");
  return Number(hour) + "h" + (minutes === "00" ? "" : minutes);
}

// Dados exclusivamente ilustrativos, sem contato ou localização reais.
const city = "Cidade Exemplo";
const state = "UF";
const street = "Rua Exemplo, nº 123, Bairro Modelo";
export const business = {
  name: "Lava Jato e Borracharia Paraíso",
  city, state, street,
  address: `${street}, ${city} - ${state}`,
  phone: "(00) 00000-0000",
  instagram: "https://www.instagram.com/lavajato_e.borracharia_paraiso/",
  hours,
  interval: `${formatHour(hours.opens)} às ${formatHour(hours.closes)}`,
} as const;

export const policies = {
  pricingNote: "Orçamento na avaliação",
  pricing: "Nesta demonstração, o orçamento é apresentado como uma avaliação sem compromisso.",
  scheduling: "O atendimento por WhatsApp é ilustrativo nesta demonstração.",
} as const;

/** A confirmação controla tanto a publicação quanto as mensagens de orçamento. */
export interface Service {
  id: string;
  category: "lava-jato" | "borracharia";
  title: string;
  summary: string;
  includes: string[];
  slug: string;
  estimatedTime?: string;
  highlight?: boolean;
  confirmed: boolean;
  pricingNote: typeof policies.pricingNote;
}

function service(slug: string, details: Pick<Service, "category" | "title" | "summary" | "includes" | "confirmed" | "highlight" | "estimatedTime">): Service {
  return { id: slug, slug, pricingNote: policies.pricingNote, estimatedTime: "", ...details };
}

export const services = [
  service("lavagem-simples", {
    category: "lava-jato", confirmed: true, title: "Lavagem simples",
    summary: "Com cera e pretinho para brilho imediato.",
    includes: ["Cera", "Pretinho"],
  }),
  service("lavagem-completa", {
    category: "lava-jato", confirmed: true, title: "Lavagem completa",
    summary: "Inclui revitalização dos plásticos.",
    includes: ["Cera", "Pretinho", "Revitalização dos plásticos"],
  }),
  service("estofado-couro", {
    category: "lava-jato", confirmed: true, highlight: true, title: "Estofado e banco de couro",
    summary: "Lavamos banco de couro e estofado.",
    includes: ["Estofado", "Banco de couro"],
  }),
  service("vulcanizacao-interna", {
    category: "borracharia", confirmed: true, title: "Vulcanização por dentro",
    summary: "Reparo feito pelo lado de dentro do pneu.",
    includes: ["Vulcanização por dentro"],
  }),
  service("conserto-painel", {
    category: "borracharia", confirmed: false, title: "Conserto de painel de carro e moto",
    summary: "TODO_PREENCHER", includes: [],
  }),
];

export const confirmedServices = services.filter(({ confirmed }) => confirmed);

export const processSteps = [
  { stage: "foam", title: "Pré-lavagem e espuma ativa", description: "Solta a sujeira pesada antes do contato com a pintura." },
  { stage: "finish", title: "Acabamento e proteção", description: "Cera, pretinho, plásticos e cuidado interno conforme o serviço." },
  { stage: "tire", title: "Borracharia e reparo de pneus", description: "Reparo por dentro do pneu quando necessário." },
] as const;

export const faq = [
  { question: "Quanto custa?", answer: policies.pricing },
  { question: "Preciso agendar?", answer: policies.scheduling },
  { question: "Qual o horário?", answer: `Funcionamos de segunda a domingo, das ${business.interval}.` },
] as const;
