# KritiquestionI 5.4 · O Pequeno Príncipe

Uma pequena viagem em cinco capítulos, feita para a Iasmin.

## Como abrir

Dê um duplo clique em `index.html`. O site funciona offline: os textos, as fontes e as ilustrações ficam todos dentro desta pasta. Também é possível abrir com um servidor local, se preferir:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Como personalizar os textos

Tudo o que é editável está em **`content.js`**. Não é preciso mexer no HTML, no CSS ou no `script.js`.

Cada capítulo tem estes campos:

| Campo | O que faz |
| --- | --- |
| `chapter` | O nome do capítulo, como “Capítulo I”. |
| `theme` | O tema curto exibido na linha de cima. |
| `title` | O título grande da página. |
| `text` | O texto principal. Use `\n` para separar parágrafos. |
| `quote` / `quoteSource` | A citação em destaque (usada no capítulo IV). |
| `button` | O texto do botão que leva à próxima parte. |
| `art` / `artAlt` | O caminho da ilustração e a descrição para acessibilidade. |
| `artNote` | A legenda abaixo da ilustração. |
| `mirror` | `true` coloca a ilustração à direita no computador. |
| `surprise` | `true` transforma o botão em “LIBERAR SURPRESA ✨”. |

Exemplo:

```js
title: "Um novo título",
text: "Primeiro parágrafo.\nSegundo parágrafo.",
```

O layout foi feito para crescer junto com o texto: se você escrever mais, a página ganha rolagem em vez de cortar o conteúdo.

## A frase final

A mensagem da recompensa é fixa de propósito:

> **This reward must be delivered personally.**

Ela está em `script.js` e não muda ao editar `content.js`. A assinatura, a ilustração final e o botão de reinício podem ser personalizados no objeto `final` de `content.js`.

## Ilustrações

As artes são SVGs em `assets/cenas/`. Para trocar uma ilustração, substitua o arquivo mantendo o mesmo nome ou atualize o caminho no campo `art` do capítulo. O formato recomendado é **1000 × 900**, para manter a proporção usada no layout.

O logotipo original fica em `assets/KritiquestionI.png` e é usado no topo e como favicon.

## Estrutura

```
index.html      Estrutura da página
styles.css      Visual, responsividade e animações
content.js      Textos editáveis
script.js       Navegação, transição e mensagem final fixa
assets/         Logo, fontes locais e ilustrações
```

## Créditos

Desenvolvido por **Kauan Technologies®** · KritiquestionI · Little Prince Edition · versão 5.4
