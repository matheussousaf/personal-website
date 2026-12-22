import { dictionaries, type Locale } from "@/i18n";
import { contacts, tools } from "./profile";

/** A reply is plain text plus optional links; rendered as React text/anchors, never as HTML. */
export type ReplyPart = string | { readonly text: string; readonly href: string };
export type Reply = readonly ReplyPart[];
export type LatestPost = { readonly title: string; readonly slug: string };

function contact(label: string) {
  const found = contacts.find((entry) => entry.label === label);
  if (!found) throw new Error(`missing ${label} contact in profile`);
  return { text: found.handle, href: found.href };
}

const email = contact("email");
const github = contact("github");

type Topic = "greeting" | "meta" | "logistics" | "reach" | "writing" | "stack" | "projects" | "background";

/** Questions are matched after `normalize`, so patterns are lowercase and unaccented. Earlier topics win. */
const patterns: Readonly<Record<Locale, Readonly<Record<Topic, RegExp>>>> = {
  en: {
    greeting: /^(hi|hello|hey|hiya|howdy|yo|oi|ola|sup|whats up|good (morning|afternoon|evening))( there| matheus| agent)?$/,
    meta: /\b(who are you|what are you|are you (real|human|matheus|a person|an? (ai|bot|llm))|llm|gpt|chatgpt|openai|claude|language model|ai|bot|how do you work)\b/,
    logistics:
      /\b(availab\w*|free|calendar|schedul\w*|book\w*|meeting|meet|call|hire|hiring|rates?|pric\w*|cost|salary|budget|when can|start date|deadline)\b/,
    reach: /\b(e ?mail|mail|contact|reach|touch|collab\w*|work together|talk to (him|matheus)|message|dm|linkedin|twitter)\b/,
    writing: /\b(writ\w*|blog\w*|posts?|articles?|essays?|read\w*|notes?|latest)\b/,
    stack:
      /\b(stack|tech\w*|tools?|languages?|frameworks?|typescript|javascript|python|react|next(js)?|node(js)?|postgres\w*|mongo\w*|aws|docker|databases?|backend|frontend|infra\w*)\b/,
    projects: /\b(projects?|portfolio|built|build|work(ed)? on|clients?|open source|github|repos?)\b/,
    background:
      /\b(background|brazil|where|based|lives?|from|location|since|start\w*|began|begin|experience|journey|history|career|who is|about (him|matheus)|years?|remote\w*)\b/,
  },
  // Brazilian devs mix in English tech words, so those stay in the Portuguese patterns too.
  pt: {
    greeting:
      /^(oi+|ola|opa|eai|e ai|fala|salve|hey|hi|hello|bom dia|boa tarde|boa noite|tudo (bem|bom|certo))( (tudo (bem|bom|certo)|matheus|agente|ai|pessoal))*$/,
    meta: /\b(quem (e|eh) (voce|vc)|o que (e|eh) (voce|vc)|(voce|vc) (e|eh) (real|humano|gente|uma pessoa|o matheus|um robo|uma ia|um bot)|ia|inteligencia artificial|robo|bot|llm|gpt|chatgpt|openai|claude|modelo de linguagem|como (voce|vc) funciona)\b/,
    logistics:
      /\b(disponib\w*|disponive\w*|livre|agenda\w*|horario\w*|reunia\w*|reunio\w*|marcar|call|ligar|ligacao|contrat\w*|freela\w*|orcamento|preco\w*|valor(es)?|quanto (custa|cobra|sai)|cobra\w*|salario|prazo\w*|quando (pode|consegue|comeca))\b/,
    reach:
      /\b(e ?mail|contato|contatar|falar com (ele|o matheus)|falo com (ele|o matheus)|mensagem|dm|linkedin|twitter|colabora\w*|trabalhar junto\w*|parceria)\b/,
    writing: /\b(escrev\w*|escrit\w*|blog\w*|posts?|artigos?|textos?|ensaios?|ler|leitura|notas?|ultimo|recente\w*|publica\w*)\b/,
    stack:
      /\b(stack|tecnolog\w*|tech|ferramentas?|linguage\w*|frameworks?|typescript|javascript|python|react|next(js)?|node(js)?|postgres\w*|mongo\w*|aws|docker|bancos? de dados|backend|back-end|frontend|front-end|infra\w*|programa\w*)\b/,
    projects:
      /\b(projetos?|portfolio|portifolio|construiu|criou|clientes?|open source|codigo aberto|github|repos?|repositorios?)\b/,
    background:
      /\b(sobre (ele|o matheus|mim)|(fala|conta)( mais)? (do|sobre)|quem (e|eh) (ele|o matheus)|historia|experiencia|carreira|trajetoria|formacao|mora|de onde|onde|brasil|localiza\w*|remoto|anos|comecou|o que ele faz|trabalha com)\b/,
  },
};

function normalize(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9@\s-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Deterministic scripted answer in the page's language: same question, same reply. Only facts already published on this page. */
export function replyTo(input: string, locale: Locale, latestPost?: LatestPost): Reply {
  const text = normalize(input);
  const matches = patterns[locale];
  const { agent, profile } = dictionaries[locale];

  if (matches.greeting.test(text)) return [agent.greeting];
  if (matches.meta.test(text)) return [agent.meta];
  if (matches.logistics.test(text)) return agent.logistics(email);
  if (matches.reach.test(text)) return agent.reach(email);
  if (matches.writing.test(text)) {
    return agent.writing(latestPost && { text: latestPost.title.toLowerCase(), href: `#post-${latestPost.slug}` });
  }
  if (matches.stack.test(text)) {
    return [agent.stack(tools.map(({ key, value }) => `${profile.tools[key]} — ${value}`).join("\n"))];
  }
  if (matches.projects.test(text)) return agent.projects(github.href);
  if (matches.background.test(text)) return agent.background();
  return [agent.fallback];
}
