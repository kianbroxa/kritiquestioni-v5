/* =========================================================
   KRITIQUESTIONI 5.4 — O PEQUENO PRÍNCIPE
   CONTEÚDO EDITÁVEL
   ---------------------------------------------------------
   É aqui que você pode trocar todos os títulos e mensagens.
   Não é necessário mexer no HTML, no CSS ou no script.

   Regras simples:
   • title, text, quote e button aceitam qualquer quantidade
     de texto — o layout se adapta e a página ganha rolagem.
   • Use \n dentro das aspas para criar uma quebra de parágrafo.
   • "mirror: true" coloca a ilustração à direita no computador.
   • A frase final da recompensa é fixa e está no script.js.
   ========================================================= */

window.KRITI_CONTENT = {
  pages: [
    {
      id: "viagem",
      chapter: "Capítulo I",
      theme: "A viagem",
      title: "Uma pequena viagem...",
      text: "Existem \"oi's ou nada ver\" que parecem pequenos acontecimentos, mas nas mãos certas (as nossas), se tornam parte de algo muito maior.",
      button: "Continuar a viagem",
      art: "assets/cenas/01-a-viagem.svg",
      artAlt: "A pequena princesa em seu pequeno planeta, sob um céu estrelado e rosado.",
      artNote: "aquarela n.º I — o pequeno planeta",
      mirror: false,
    },
    {
      id: "dois-universos",
      chapter: "Capítulo II",
      theme: "Dois pequenos universos",
      title: "Dois pequenos universos",
      text: "Antes de nos conhecermos, vivíamos histórias distintas e separadas, nosso próprio universo. Porém, de alguma forma, eles se entrelaçaram, e agora fazemos parte do universo um do outro.",
      button: "Seguir para o próximo encontro",
      art: "assets/cenas/02-dois-universos.svg",
      artAlt: "A pequena princesa em seu planeta e um príncipe ao longe, unidos por uma constelação dourada.",
      artNote: "aquarela n.º II — o encontro",
      mirror: true,
    },
    {
      id: "a-tulipa",
      chapter: "Capítulo III",
      theme: "A tulipa",
      title: "Aquilo que torna alguém único",
      text: "Talvez seja isso que torna alguém tão especial: não apenas quem essa pessoa é, mas tudo aquilo que construímos com ela. Cada conversa, cada momento e cada pequeno detalhe que passa a ter um significado enorme.",
      button: "Continuar a viagem",
      art: "assets/cenas/03-a-tulipa.svg",
      artAlt: "Uma tulipa rosada protegida por uma redoma de vidro sobre um pequeno planeta.",
      artNote: "aquarela n.º III — a tulipa",
      mirror: false,
    },
    {
      id: "a-raposa",
      chapter: "Capítulo IV",
      theme: "A raposa",
      title: "A raposa",
      quote: "Tu te tornas eternamente responsável por aquilo que cativas.",
      quoteSource: "Antoine de Saint-Exupéry · O Pequeno Príncipe",
      text: "E acho que essa é uma das coisas mais bonitas que aconteceram entre nós. Você me cativou, e espero ter conseguido cativar você também. Porque, de alguma forma, agora somos responsáveis um pelo outro. Pelo carinho que construímos, pelos sentimentos que compartilhamos e por tudo aquilo que ainda podemos viver juntos.",
      button: "Guardar essa verdade",
      art: "assets/cenas/04-a-raposa.svg",
      artAlt: "A pequena princesa sentada ao lado da raposa em dunas cor-de-rosa, diante do pôr do sol.",
      artNote: "aquarela n.º IV — o que se vê com o coração",
      mirror: true,
    },
    {
      id: "a-lembranca",
      chapter: "Capítulo V",
      theme: "A lembrança",
      title: "Uma lembrança dessa viagem",
      text: "E como toda pequena viagem merece uma lembrança, preparei algo para você. Uma coisinha que espero que faça você lembrar dessa história e, principalmente, de nós.",
      button: "LIBERAR SURPRESA ✨",
      art: "assets/cenas/05-a-lembranca.svg",
      artAlt: "A pequena princesa, de costas, diante de um horizonte rosado, um avião ao longe e uma estrela luminosa.",
      artNote: "aquarela n.º V — a lembrança",
      mirror: false,
      surprise: true,
    },
  ],

  final: {
    id: "recompensa",
    eyebrow: "KritiquestionI · Little Prince Edition",
    illustration: "assets/cenas/final-a-recompensa.svg",
    illustrationAlt: "Uma tulipa protegida por uma redoma, sobre um pequeno planeta estrelado.",
    signature: "Para Iasmin, com amor.",
    restart: "Reler a viagem",
  },
};
