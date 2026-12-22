import type { Reply, ReplyPart } from "@/components/site/contact-agent-replies";
import type { Dictionary } from "./en";

const topics = "a trajetória dele, a stack, o que ele escreve ou como falar com ele";

export const pt: Dictionary = {
  meta: {
    title: "Matheus Sousa — Engenheiro de Software",
    description:
      "Engenheiro de software no Brasil. Trabalho com IA e compartilho notas sobre software, interfaces e as coisas que ando construindo.",
    about: {
      title: "sobre",
      description:
        "Matheus Sousa é engenheiro de software no Brasil. O trabalho dele passa por IA, desenvolvimento de produto e interfaces.",
    },
    writing: {
      title: "textos",
      description: "Textos de Matheus Sousa sobre software, interfaces e como construir pra web.",
    },
  },
  skipLink: "pular para o conteúdo",
  identity: {
    name: "matheus sousa",
    role: "nerd de tecnologia",
    portrait: "retrato do matheus em pixel art",
  },
  nav: {
    label: "principal",
    index: "início",
    about: "sobre",
    writing: "textos",
    contact: "contato",
  },
  language: "idioma",
  readMode: {
    label: "modo leitura",
    exit: "sair do modo leitura (esc)",
  },
  resumeChat: "voltar pra conversa",
  profile: {
    introduction: "sou o matheus, engenheiro de software aqui no brasil.",
    story: [
      "trabalho com ia e construo produtos, desde destrinchar uma ideia até acertar os detalhes. gosto de estar envolvido tanto em como uma coisa funciona quanto em como as pessoas usam ela.",
      "aqui eu escrevo sobre software, interfaces e as coisas que ando aprendendo e fazendo.",
    ],
    tools: {
      languages: "linguagens",
      interface: "interface",
      runtime: "runtime",
      data: "dados",
      infra: "infra",
    },
  },
  index: {
    note: "trabalho com ia e escrevo sobre software, interfaces e as coisas que ando construindo.",
    more: "mais sobre mim",
    writing: "textos",
    allWriting: "todos os textos →",
    tools: "no dia a dia",
    contact: "contato",
  },
  about: {
    heading: "sobre mim",
    getInTouch: "fala comigo →",
  },
  writing: {
    heading: "textos",
    note: "notas sobre software, interfaces e como construir pra web.",
  },
  post: {
    back: "← textos",
    backToWriting: "← voltar pros textos",
    readingTime: (time: string) => `${time} de leitura`,
    loadingEmbed: "Carregando o post…",
    reach: {
      businesses: "negócios",
      horizontal: "horizontal",
      vertical: "vertical",
      forAll: (businesses: string) => `pra todos eles: ${businesses}`,
      onlyFor: (business: string) => `só pra ${business}`,
    },
  },
  notFound: {
    heading: "página não encontrada",
    note: "essa página não existe, ou mudou de lugar.",
    home: "← voltar pro início",
  },
  contact: {
    options: "opções de contato",
    conversation: "conversa de contato",
    back: "voltar pras opções de contato",
    backTitle: "voltar pro contato",
    newChat: "nova conversa",
    log: "conversa com o meu agente",
    authors: { you: "você", agent: "agente" },
    replying: "o agente está respondendo",
    inputLabel: "mensagem pro meu agente",
    placeholder: "fala com o meu agente",
    send: "enviar mensagem",
    suggestionsLabel: "perguntas sugeridas",
    suggestions: ["me fala do matheus", "qual é a stack dele?", "o que ele anda escrevendo?"],
  },
  agent: {
    greeting: `oi! posso te ajudar a conhecer o matheus: ${topics}. o que você quer saber?`,
    meta: "por enquanto este chat usa respostas simuladas, não um modelo de linguagem de verdade. dá pra responder algumas perguntas sobre o matheus com o que está neste site.",
    logistics: (email: ReplyPart): Reply => [
      "pra falar de disponibilidade, detalhes de projeto ou valores, o melhor é perguntar direto pro matheus. o email dele é ",
      email,
      ".",
    ],
    reach: (email: ReplyPart): Reply => [
      "o jeito certo de falar com o matheus é por email: ",
      email,
      ". ele mora no brasil, trabalha remoto e curte novos projetos e colaborações.",
    ],
    writing: (latest?: ReplyPart): Reply => {
      const index = ["o resto está em ", { text: "textos", href: "#writing" }, "."] as const;
      if (!latest) return ["ele escreve notas sobre software, interfaces e como construir pra web. ", ...index];
      return ["ele escreve notas sobre software, interfaces e como construir pra web. o mais recente é ", latest, ". ", ...index];
    },
    stack: (lines: string) => `a stack de sempre dele:\n${lines}`,
    projects: (github: string): Reply => [
      "os projetos públicos e as contribuições do matheus estão no ",
      { text: "github", href: github },
      ".",
    ],
    background: (): Reply => [
      "o matheus é engenheiro de software e mora no brasil. ele trabalha com ia e constrói produtos, desde destrinchar uma ideia até acertar os detalhes. ele escreve sobre software, interfaces e o que anda fazendo. tem ",
      { text: "mais sobre o trabalho dele", href: "#about" },
      " na página sobre.",
    ],
    fallback: `posso ajudar com ${topics}. por onde você quer começar?`,
  },
};
