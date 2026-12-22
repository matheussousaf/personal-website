---
title: A resposta sempre foi 42
date: 2026-12-22
slug: asking-the-right-question
readingTime: 6 min
tags: [Inteligência Artificial, Software, Produto]
---

Se você é minimamente nerd, já sabe onde isso vai dar. Sim, é *O Guia do Mochileiro das Galáxias*, e sim, usar o 42 pra falar sobre fazer as perguntas certas já virou um baita clichê.

> [!NOTE] nunca leu?
>
> Um supercomputador chamado Pensador Profundo passa sete milhões e meio de anos calculando a resposta para a vida, o universo e tudo mais, e volta com 42. Só 42. Ninguém entende nada, e o computador diz que é porque ninguém sabia direito qual era a pergunta.

Vou usar mesmo assim, porque sinto que é exatamente isso que a gente está vivendo como dev agora, toda vez que trabalha com um agente. A gente ganhou a máquina que dá as respostas, e ela nem leva milhões de anos (a não ser que você tenha deixado o [ultracode](#ultracode) ligado). Agora a gente precisa descobrir o que perguntar pra ela.

### Agora dá pra fazer tudo

Praticamente tudo que é tecnicamente possível em software dá pra fazer hoje.

E não são só os devs. Gente que trabalha com tecnologia mas não escreve código, tipo designers, PMs ou o pessoal do suporte, já está colocando coisa no ar sozinha em vez de esperar alguém pegar o ticket. Até o seu vizinho está pedindo pro Claude fazer um app pro time de futebol do filho adolescente dele.

E o app dele provavelmente vai ficar bom, porque ele está em todo jogo e sabe exatamente do que o time precisa. Ele já tem a pergunta. Quando você constrói pros outros, isso não vem de graça, e poder construir qualquer coisa só facilita construir a coisa errada.

Digamos que eu esteja trabalhando num software pra clínicas veterinárias, e alguém me pede pra colocar um chat entre a clínica e os tutores dos pets. Um ou dois anos atrás, isso era uma quantidade absurda de trabalho, e muitas vezes simplesmente não era uma opção. A maior parte desse trabalho estava em coisas assim:

> [!ASK] E se o Wi-Fi de alguém cair?
>
> Aí você precisa perceber que a conexão caiu, reconectar e buscar tudo que a pessoa perdeu nesse meio-tempo.

> [!ASK] E se a pessoa apertar enviar enquanto está reconectando?
>
> Aí você precisa mostrar a mensagem na hora, colocar numa fila e tentar de novo. E cada mensagem precisa ter o próprio ID, pra nova tentativa não mandar ela duas vezes.

> [!ASK] E se duas pessoas estiverem conectadas em servidores diferentes?
>
> Aí você precisa de algo tipo um pub/sub no Redis pra passar as mensagens de um pro outro, e de um lugar só que decide a ordem.

> [!ASK] E se a pessoa estiver com o chat aberto no celular e no notebook?
>
> Aí você precisa do contador de não lidas e da confirmação de leitura sincronizados em todo lugar.

Naquela época, cada uma dessas teria me custado dias, e eu provavelmente só ia descobrir a próxima quando quebrasse. Hoje eu passo pela lista inteira numa tarde. O que antes era o projeto inteiro agora é só o primeiro dia.

Quando construir levava tanto tempo, tinha outra lista que você precisava acertar antes de escrever qualquer linha de código:

- Os tutores querem mesmo conversar, ou só querem saber se o resultado do exame saiu?
- O que eles esperam quando o cachorro está passando mal às 11 da noite e ninguém responde?
- Alguém na clínica tem tempo de responder entre uma consulta e outra?
- Alguém ia sentir falta se a gente tirasse?

Era por isso que a gente escrevia requisitos e specs. Descobrir que estava errado no meio do caminho custava caro demais, então você tentava responder tudo de antemão e iterava no documento em vez de no código. Era um bom jeito de fazer as coisas. Mas tudo aquilo é chute até alguém usar de verdade, e ninguém usava nada até o finalzinho.

```timeline
antes: requisitos, spec, design, código, testes, *release
agora: pede, faz, *testa, pede, faz, *testa, pede, faz, *testa
alguém usa de verdade
```

O [Manifesto Ágil](https://agilemanifesto.org/iso/ptbr/manifesto.html) já pedia "software em funcionamento mais que documentação abrangente" e "responder a mudanças mais que seguir um plano" lá em 2001. A ideia estava certa, mas construir ainda era lento, então até o ágil parecia lento.

Sinto que esse ciclo de pedir, fazer e testar em que a gente vive agora é o que eles estavam falando lá atrás: ciclos curtos, feedback de usuário de verdade, e aí roda de novo. A diferença é que agora a gente tem capacidade de entregar isso de fato.

Então eu posso colocar uma versão pequena daquele chat na mão de uma clínica, ver como eles usam, ouvir o que eles têm a dizer e voltar com uma versão melhor no dia seguinte. Se a ideia era errada, jogo fora e quase não perdi nada. Cada ciclo me deixa mais perto da pergunta certa, e às vezes construir é o jeito de fazer a pergunta.

Ou seja, ter a solução pronta não é mais o problema. O problema é saber se a gente deveria fazer aquilo, e se sim, como as pessoas querem interagir com isso e como deixar essa experiência boa de verdade.

42 é uma resposta sem sentido. O computador fez todo o trabalho, tem certeza absoluta do resultado, e ninguém consegue fazer nada com aquilo. Sinto que a gente está num loop fazendo esse mesmo tipo de pergunta pros agentes. A gente pede uma coisa que quer e recebe o que provavelmente é a solução certa pra ela. Roda, os testes passam, e ainda assim pode ser um 42, porque o que a gente quer nem sempre é o que deveria entregar, nem o que o usuário quer, nem o que faz o software ser bom.

Aí a gente pergunta de novo, e de novo. Qualquer um consegue rodar esse loop hoje. A melhor habilidade que você pode ter é precisar de menos ciclos pra sair dele, e pra isso você tem que entender como é um software bom pra quem está usando.

### Software vai ser barato

Algumas pessoas vão se aventurar, mas acho que a maioria nunca vai construir software, e nem vai precisar. Elas nem vão pensar naquilo como software. Vão ter um agente pessoal, tipo [se o Claude e o Jarvis tivessem um filho](https://openai.com/index/meet-skydive/), que simplesmente resolve o que elas precisarem sem elas terem que meter a mão na solução.

E o que acontece com as empresas de software? Acho que elas vão ter que ficar muito específicas e muito verticais.

```reach
veterinários, advogados, academias, restaurantes
horizontal: lista de tarefas, criador de formulários
vertical: consultas, vacinas, receitas, exames
```

Se qualquer um consegue construir a própria versão do seu software, o seu trabalho é deixar ele tão bom que fazer isso seria perda de tempo. As pessoas vão escolher o seu porque dá pra sentir que alguém dedicou a vida inteira àquela coisa específica e caprichou nela pra elas. E mesmo assim, os agentes provavelmente vão ser os principais usuários do seu software.

### E o que sobra pra gente?

A pergunta.

Acho que essa vai ser a principal habilidade de um dev. Qualquer um pode pedir um software pra um agente e receber algo que funciona. A diferença é que quem pensa a fundo sobre software entende como os usuários pensam, e como arquitetar uma solução que encaixa no que eles precisam. É isso que faz chegar lá em menos ciclos.

E sim, quem sabe de verdade o que quer são os usuários, então, na teoria, eles mesmos poderiam construir. Alguns vão, tipo o seu vizinho com o time de futebol. Mas qualquer um também pode cozinhar em casa, e os restaurantes continuam lotados. Conseguir fazer uma coisa não quer dizer que você quer fazer toda vez, e às vezes você só quer que alguém muito bom naquilo faça pra você.

Devs muito bons têm um feeling pro que as pessoas precisam. Alguém pede um chat, e eles já sacam que as pessoas só querem saber se o resultado do exame saiu. É uma mistura de intuição, bom gosto e experiência. Eles construíram e usaram tanto software ao longo dos anos que simplesmente sabem como é um software bom. Não dá pra colocar isso num manual, e provavelmente é o que vai fazer eles se destacarem.

Ser dev sempre foi sobre criar coisas. Ter ideias novas, construir, e transformar isso num produto que as pessoas querem usar. Escrever o código só tomava tanto do nosso tempo que era fácil esquecer. Agora que não toma mais, esse lado do trabalho ficou muito mais evidente do que antes, e muito mais necessário também.

Enfim, pedi pro meu agente uma boa forma de terminar este post. Ele respondeu 42.
