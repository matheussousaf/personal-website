---
title: Interfaces de voz são o futuro?
date: 2024-05-13
slug: voice-user-interfaces
readingTime: 2 min
tags: [UI, Inteligência Artificial, ChatGPT]
---

Esses dias a internet pirou com o lançamento do [Chat GPT-4o](https://openai.com/index/gpt-4/). O anúncio mostrou umas features de cair o queixo: agora ele entende vídeo, áudio e texto, e conversa com você por uma interface de voz — tipo uma Siri/Alexa turbinada, que percebe o que está acontecendo ao redor e não só o áudio ou o texto. Mas o que impressionou mesmo foi o jeito como ele interage.

O modelo de [LLM](https://pt.wikipedia.org/wiki/Modelo_de_linguagem_de_grande_escala) respondia com uma voz quase humana, entonação natural, uma noção de contexto muito boa e até uma piadinha aqui e ali. A narrativa de que “a IA vai substituir a gente” voltou com tudo, e teve quem jurasse que a gente já tinha chegado oficialmente na [AGI](https://pt.wikipedia.org/wiki/Intelig%C3%AAncia_artificial_geral).

[TWEET](https://x.com/LounasGana/status/1790121933347991630)

*A sociedade vai implodir! Os robôs movidos a IA vão roubar nossos empregos e a guerra contra as máquinas VAI FINALMENTE COMEÇAR!*

![images](https://media2.giphy.com/media/lkwnYgfiNFySs/giphy.gif?cid=7941fdc6q49qqit66r6emada1h1hqvyd14cjffwv14nr5ogb&ep=v1_gifs_search&rid=giphy.gif&ct=g)

O que pouca gente sabe é que o Processamento de Linguagem Natural (NLP) existe há um bom tempo, com estudos que vêm lá dos anos 1940, logo depois da Segunda Guerra. Conforme a tecnologia evolui, dá pra criar modelos probabilísticos/matemáticos extremamente refinados, turbinados por deep learning e várias outras técnicas de machine learning, o que gera diálogos cada vez mais complexos, com mais profundidade de contexto e respostas mais naturais. Junta isso com um modelo de geração de voz muito bom e você tem aquela sensação de “*estar falando com uma pessoa*”, mas isso tem mais a ver com a nossa capacidade de reconhecer padrões do que com a capacidade real de uma máquina se comunicar. No geral, modelos de IA ainda são bem ruins em problemas complexos, e até o novinho ChatGPT-4…

[TWEET](https://x.com/Dishpit/status/1790131844572209583)

> Resumindo: não, você não precisa se preocupar com as máquinas dominando o mundo… pelo menos não por enquanto
> 

Depois de ler umas boas dezenas de tweets, percebi que o papo de que a IA vai dominar tudo provavelmente vai ser o centro das discussões sobre LLMs nos próximos tempos, mas tem uma coisa que eu quase não vi ninguém comentando: é uma ótima oportunidade pra falar do estado atual das interfaces de voz, as VUIs (voice-user interfaces). Tenho certeza de que muita gente ia achar incrível ter um assistente tipo o Jarvis pra ajudar nas tarefas de casa, organizar a agenda, fazer as compras do mercado etc. Só que desenvolver VUIs traz um monte de desafios que você normalmente não tem numa experiência de usuário comum.

Eu já brinquei com sites controlados por voz no passado, mas nunca desenvolvi de verdade uma VUI robusta. Então, pra este artigo, dei uma pesquisada nos principais problemas de construir uma. Foi isso que eu encontrei:

Os problemas que devs enfrentam ao construir VUIs são:

1. Entendimento de contexto
2. Segurança e privacidade

---

### 1. Entendimento de contexto

Um dos principais problemas das VUIs é entender o contexto do usuário. Reconhecimento de fala já é um problema difícil por si só, com a quantidade de idiomas e sotaques que existem por aí. Soma isso à falta de contexto, joga um pouquinho de barulho de fundo e pronto: vira um pesadelo pro dev conseguir identificar direito o que o usuário quer.

### 2. Segurança e privacidade

A maioria das VUIs tem algum tipo de wake word, ou seja, ela precisa ficar escutando o que o usuário fala pra funcionar. Todo mundo sabe que coleta de dados é um baita problema no mundo da tecnologia, ainda mais nessa área, e muita gente não confia nesse tipo de interface, com medo de ter os dados coletados sem autorização. Além disso, a VUI precisa que você fale as instruções alto e claro, o que significa que você também tem que contar pro *mundo inteiro* o que está tentando fazer.

E tem mais: os usuários ficam meio desconfiados quando o assunto é interface por voz. A maioria dos apps do dia a dia não funciona por voz, e existem poucos casos de uso reais pra isso em sistemas complexos.

---

> E agora? A gente simplesmente joga a ideia de VUI no lixo?
> 

Não. Eu acredito que as VUIs têm o seu nicho dentro do desenvolvimento de software. Privacidade é um problemão pras aplicações do dia a dia, como o app do seu banco, redes sociais e vários outros sistemas que lidam com informação sensível, mas um passo na direção de refinar o entendimento de contexto, como o ChatGPT-4o, pode ser uma melhoria enorme rumo a uma experiência melhor. E a velocidade com que a área de IA está mudando deixa a gente cada dia mais perto de entender e se comunicar melhor com os usuários.

VUIs podem ser incrivelmente poderosas pra muita gente. Interfaces de voz que entendem **de verdade** o contexto e a intenção podem derrubar barreiras pra pessoas com deficiências físicas ou cognitivas, permitindo uma conversa fluida e natural em vez de depender de comandos de voz com uma “navegação” complicada. Isso dá ao usuário um controle direto e imediato sobre o ambiente, sem você precisar apresentar e ensinar o jeito específico de usar a sua aplicação. Junta isso com respostas personalizadas, feedback adaptativo e integrações sem atrito com os apps modernos, e as VUIs podem virar o jogo nos próximos anos.

Além delas, as pessoas idosas também podem ficar sobrecarregadas com a quantidade de informação dos dias de hoje. Interfaces de voz são essenciais pra diminuir a distância entre o avanço da tecnologia e a capacidade humana. Pra quem já tem mais idade e enfrenta dificuldade de locomoção, perda de visão ou lapsos de memória, uma VUI bem feita é mais do que uma comodidade: é uma tábua de salvação. Ela pode ler mensagens em voz alta, criar lembretes pros remédios, ajustar a luz ou a temperatura e fazer ligações de emergência, sem exigir que a pessoa aprenda interfaces novas. Isso não só preserva a independência dela, como também alivia o peso de quem cuida e dá mais confiança pra usar serviços digitais.

### Conclusão

Interfaces de voz não são perfeitas pro uso no dia a dia e provavelmente nunca vão ser. Mas acho importante que a gente, como dev, trabalhe em formas de incluir e dar suporte melhor a todo tipo de pessoa. Fechar essa lacuna de acessibilidade pra que a tecnologia funcione de verdade pra todo mundo.
