import type { Reply, ReplyPart } from "@/components/site/contact-agent-replies";

const topics = "his background, stack, writing, or how to reach him";

export const en = {
  meta: {
    title: "Matheus Sousa — Software Engineer",
    description:
      "Software engineer in Brazil. Working with AI and sharing notes on software, interfaces, and the things I’m building.",
    about: {
      title: "about",
      description:
        "Matheus Sousa is a software engineer based in Brazil. His work includes AI, product development, and interfaces.",
    },
    writing: {
      title: "writing",
      description: "Posts by Matheus Sousa on software, interfaces and building for the web.",
    },
  },
  skipLink: "skip to content",
  identity: {
    name: "matheus sousa",
    role: "tech nerd",
    portrait: "pixel portrait of matheus",
  },
  nav: {
    label: "primary",
    index: "index",
    about: "about",
    writing: "writing",
    contact: "contact",
  },
  language: "language",
  readMode: {
    label: "read mode",
    exit: "exit read mode (esc)",
  },
  resumeChat: "resume chat",
  profile: {
    introduction: "i’m matheus, a software engineer based in brazil.",
    story: [
      "i work with ai and build products, from working through an idea to getting the details right. i enjoy being involved in both how something works and how people use it.",
      "i write here about software, interfaces, and the things i’m learning and making.",
    ],
    tools: {
      languages: "languages",
      interface: "interface",
      runtime: "runtime",
      data: "data",
      infra: "infra",
    },
  },
  index: {
    note: "i work with ai and write about software, interfaces, and the things i’m building.",
    more: "more about me",
    writing: "writing",
    allWriting: "all writing →",
    tools: "usually with",
    contact: "contact",
  },
  about: {
    heading: "about me",
    getInTouch: "get in touch →",
  },
  writing: {
    heading: "writing",
    note: "notes on software, interfaces, and building for the web.",
  },
  post: {
    back: "← writing",
    backToWriting: "← back to writing",
    readingTime: (time: string) => `${time} read`,
    loadingEmbed: "Loading embedded post…",
    reach: {
      businesses: "businesses",
      horizontal: "horizontal",
      vertical: "vertical",
      forAll: (businesses: string) => `for all of them: ${businesses}`,
      onlyFor: (business: string) => `only for ${business}`,
    },
  },
  notFound: {
    heading: "page not found",
    note: "this page doesn’t exist, or it has moved.",
    home: "← back to the index",
  },
  contact: {
    options: "contact options",
    conversation: "contact conversation",
    back: "back to contact options",
    backTitle: "back to contact",
    newChat: "new chat",
    log: "conversation with my agent",
    authors: { you: "you", agent: "agent" },
    replying: "agent is replying",
    inputLabel: "message my agent",
    placeholder: "talk to my agent",
    send: "send message",
    suggestionsLabel: "suggested questions",
    suggestions: ["tell me about matheus", "what’s his stack?", "what’s he writing?"],
  },
  agent: {
    greeting: `hey! i can help you get to know matheus — ${topics}. what would you like to know?`,
    meta: "this chat uses mocked replies for now, rather than a live language model. i can answer a few questions about matheus using the information on this site.",
    logistics: (email: ReplyPart): Reply => [
      "for availability, project details, or rates, the best person to ask is matheus. you can reach him at ",
      email,
      ".",
    ],
    reach: (email: ReplyPart): Reply => [
      "email is the real way to reach matheus: ",
      email,
      ". he’s based in brazil, works remotely, and is interested in new projects and collaboration.",
    ],
    writing: (latest?: ReplyPart): Reply => {
      const index = ["everything else is under ", { text: "writing", href: "#writing" }, "."] as const;
      if (!latest) return ["he writes notes on software, interfaces, and building for the web. ", ...index];
      return ["he writes notes on software, interfaces, and building for the web. the latest is ", latest, ". ", ...index];
    },
    stack: (lines: string) => `his usual stack:\n${lines}`,
    projects: (github: string): Reply => [
      "you can explore matheus’s public projects and contributions on ",
      { text: "github", href: github },
      ".",
    ],
    background: (): Reply => [
      "matheus is a software engineer based in brazil. he works with ai and builds products, from working through an idea to getting the details right. he writes about software, interfaces, and what he’s making. ",
      { text: "more about his work", href: "#about" },
      " is on the about page.",
    ],
    fallback: `i can help with ${topics}. which would you like to explore?`,
  },
};

export type Dictionary = typeof en;
