---
name: ui-ux-pro-max
description: "Use ao revisar UX e acessibilidade de um site pessoal: fluxo de navegação, ergonomia, estados de interação, clareza do conteúdo, responsividade, contraste, teclado e prevenção de erros. Acione para auditoria de UI/UX, revisão final ou melhoria de usabilidade."
argument-hint: "Informe o fluxo ou componente que precisa ser revisado"
---

# UI/UX Pro Max para Site Pessoal

Use esta skill depois que o aluno já tiver uma primeira versão. Revise a experiência pela perspectiva de uma pessoa visitante e de um aluno que precisará entender o código depois. Priorize problemas observáveis e correções pequenas.

## Procedimento

1. Defina o fluxo principal, por exemplo: entender quem é a pessoa, conhecer projetos e entrar em contato.
2. Percorra esse fluxo em desktop, tela estreita e somente com teclado.
3. Registre problemas por gravidade: bloqueia a tarefa, causa confusão ou reduz o acabamento.
4. Corrija primeiro navegação, conteúdo ausente, controles inacessíveis e sobreposições.
5. Preserve padrões familiares de interação e escreva rótulos orientados à ação.
6. Verifique estados padrão, hover, foco, ativo, aberto, vazio e erro quando aplicáveis.
7. Faça uma mudança por vez e valide novamente o fluxo afetado.

## Checklist de revisão

### Clareza

- A primeira tela comunica nome, área e próximo passo.
- Títulos permitem entender a página ao escanear.
- Links descrevem o destino; botões descrevem a ação.
- Nenhum texto explica detalhes visuais ou instruções óbvias da interface.

### Interação

- Controles clicáveis têm área estável e tamanho confortável.
- Estados de foco são visíveis e não dependem somente de cor.
- Menus informam estado com `aria-expanded` e não cobrem outros controles.
- Toda ação por mouse possui equivalente por teclado.
- Movimento respeita `prefers-reduced-motion`.

### Responsividade

- Conteúdo funciona em 320 px sem rolagem horizontal.
- Textos longos quebram linha sem escapar do contêiner.
- Grids se reorganizam sem alterar a ordem de leitura.
- Conteúdo dinâmico não redimensiona controles ou desloca o layout.

### Acessibilidade

- Estrutura usa landmarks e ordem lógica de títulos.
- Imagens informativas têm `alt`; decorativas usam `alt=""`.
- Contraste é medido, não apenas estimado.
- O zoom em 200% preserva conteúdo e operação.
- A ordem de foco acompanha a ordem visual.

## Formato da resposta

Antes de editar, apresente no máximo cinco achados, ordenados por impacto. Para cada um, informe o comportamento observado, a mudança proposta e como validar. Depois, implemente somente o conjunto solicitado pelo aluno.

## Limites

- Não adicione frameworks, analytics, backend ou formulários que enviem dados.
- Não use `exemplo/` como solução para substituir o trabalho do aluno.
- Não amplie o site com funcionalidades que não ajudam o fluxo principal.
- Não substitua conteúdo pessoal por texto promocional genérico.
- Consulte `docs/acessibilidade-basica.md` e execute `npm run lint` ao finalizar.
