---
name: frontend-design
description: "Use ao criar ou refinar a aparência de um site pessoal em HTML e CSS: direção visual, tipografia, cores, composição, espaçamento, responsividade e acabamento frontend. Acione para pedidos de layout, estilo, identidade visual, hero, portfólio ou redesign."
argument-hint: "Descreva o perfil, conteúdo e direção visual desejada"
---

# Frontend Design para Site Pessoal

Crie uma interface autoral, legível e fácil de manter por quem está começando. O projeto pode estar vazio: parta das decisões do aluno, não do conteúdo em `exemplo/`.

## Procedimento

1. Leia `index.html` e `style.css` para identificar se o aluno ainda está começando do zero.
2. Se faltarem briefing e conteúdo, faça perguntas e espere as respostas antes de escrever código.
3. Identifique a pessoa apresentada, o conteúdo real e o objetivo principal da página.
4. Proponha direções visuais e espere o aluno escolher uma.
5. Defina variáveis CSS para cores e dimensões compartilhadas.
6. Estabeleça hierarquia por tipografia, escala, contraste e espaço, não por caixas em excesso.
7. Implemente primeiro o fluxo principal e depois adapte para telas estreitas.
8. Verifique foco, contraste, movimento reduzido, zoom e textos longos.
9. Resuma as mudanças e indique decisões ou conteúdo que ainda dependem do aluno.

## Critérios visuais

- Faça nome, trabalho ou identidade da pessoa aparecerem no primeiro viewport.
- Use tipografia com personalidade para títulos e uma família legível para textos.
- Evite Arial, Roboto, Inter e pilhas padrão quando fontes externas já estiverem disponíveis.
- Use uma paleta equilibrada, com neutros, cor principal e destaque; não domine a tela com uma única família de cor.
- Não use gradientes, esferas decorativas ou ilustrações genéricas para preencher espaço.
- Não transforme seções inteiras em cards flutuantes nem coloque cards dentro de cards.
- Reserve cards para itens repetidos, como projetos.
- Mantenha raio de borda em até `8px`, salvo se o design existente exigir outro padrão.
- Use dimensões e grids estáveis para evitar saltos de layout.
- Não dimensione fonte diretamente pela largura da viewport.
- Use ícones familiares em botões compactos e forneça `aria-label` e `title` quando necessário.

## Limites

- Não copie nem adapte automaticamente o código de `exemplo/`.
- Construa uma etapa por vez e preserve as decisões já aprovadas pelo aluno.
- Não adicione frameworks, bibliotecas de componentes ou dependências sem autorização.
- Não invente biografia, projetos, métricas ou contatos.
- Não remova semântica ou acessibilidade para alcançar um efeito visual.
- Prefira uma mudança pequena, testável no Live Server e explicável ao aluno.

## Verificação final

- Teste larguras próximas a 320 px, 768 px e 1280 px.
- Confirme que nenhum texto ou controle se sobrepõe.
- Percorra links e botões somente com teclado.
- Confirme que o conteúdo principal continua visível sem JavaScript.
- Execute `npm run lint`.
