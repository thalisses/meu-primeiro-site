# 15 prompts para criar seu site pessoal do zero

Use os prompts na ordem ou escolha somente o que ajuda na etapa atual. Envie um por vez, revise as mudanças e teste no Live Server. Não permita que a IA invente informações sobre você.

## Descoberta e planejamento

### 1. Entrevista de briefing

> Quero criar um site pessoal do zero. Antes de programar, faça no máximo 7 perguntas curtas sobre objetivo, público, conteúdo, estilo, cores, imagens e contato. Não edite arquivos ainda e não invente respostas.

**Resultado esperado:** perguntas que ajudam você a tomar as primeiras decisões.

### 2. Resumo das decisões

> Organize minhas respostas em um briefing com: objetivo, público, mensagem principal, conteúdo disponível, direção visual e funcionalidades desejadas. Marque informações ausentes com `[decidir]` e espere minha confirmação.

**Resultado esperado:** referência curta e fiel para os próximos pedidos.

### 3. Mapa da página

> Com base no briefing confirmado, proponha as seções e a ordem de leitura. Explique a função de cada seção e quais elementos HTML semânticos serão usados. Não escreva código ainda.

**Resultado esperado:** plano da página antes da implementação.

## Estrutura HTML

### 4. Primeira seção

> Implemente somente a primeira seção aprovada em `index.html`. Use HTML semântico, conteúdo verdadeiro do meu briefing e um `h1` claro. Não escreva CSS ou JavaScript e explique cada elemento criado.

**Resultado esperado:** primeiro conteúdo visível, ainda sem estilos.

### 5. Estrutura completa

> Complete em `index.html` as demais seções aprovadas. Mantenha ordem lógica de títulos, landmarks e links descritivos. Não copie `exemplo/`, não invente conteúdo e não altere `style.css` ou `script.js`.

**Resultado esperado:** página completa em conteúdo e estrutura.

### 6. Imagens e recursos

> Ajude-me a planejar as imagens do site. Para cada seção, diga se uma imagem é necessária, que arquivo devo colocar em `assets/` e qual texto alternativo comunica sua finalidade. Não use imagens genéricas apenas para decorar.

**Resultado esperado:** lista consciente de recursos antes de adicioná-los.

## Direção visual e responsividade

### 7. Exploração visual

> Use a skill `frontend-design` e proponha 3 direções visuais diferentes para meu briefing. Para cada uma, descreva tipografia, paleta, composição e sensação. Não edite o código até eu escolher.

**Resultado esperado:** alternativas reais em vez de um visual automático.

### 8. Fundamentos do CSS

> Implemente em `style.css` a direção visual que escolhi. Comece com variáveis de cor, tipografia, estilos globais, foco visível e layout da primeira seção. Preserve o HTML e explique como alterar cada variável.

**Resultado esperado:** base visual compreensível e fácil de ajustar.

### 9. Responsividade

> Complete o layout responsivo em `style.css`. Verifique 320 px, 768 px e 1280 px, sem sobreposição ou rolagem horizontal. Não esconda conteúdo importante no celular.

**Resultado esperado:** a mesma experiência funciona em diferentes telas.

## Interações JavaScript

### 10. Escolha da interação

> Analise meu site e sugira no máximo 3 interações simples que resolvam uma necessidade real. Para cada uma, explique benefício, comportamento e complexidade. Não escreva código até eu escolher.

**Resultado esperado:** decisão de JavaScript baseada em utilidade.

### 11. Implementação incremental

> Implemente somente a interação escolhida em `script.js`. Use JavaScript simples, sem bibliotecas, preserve funcionamento sem JavaScript quando possível e garanta operação por teclado. Explique como testar.

**Resultado esperado:** uma interação funcional que você consegue compreender.

### 12. Estados da interação

> Revise a interação para estados padrão, hover, foco, ativo, aberto e erro quando aplicáveis. Sincronize os atributos ARIA necessários e respeite `prefers-reduced-motion`.

**Resultado esperado:** comportamento consistente para diferentes formas de uso.

## Conteúdo e acessibilidade

### 13. Conteúdo sem invenções

> Revise os textos usando somente estes fatos: **[cole seus fatos]**. Torne-os claros e concisos, mantenha meu tom e marque qualquer informação ausente com `[completar]` em vez de inventar.

**Resultado esperado:** conteúdo autêntico e pendências explícitas.

### 14. Revisão de UX e acessibilidade

> Use a skill `ui-ux-pro-max` para revisar fluxo, semântica, títulos, contraste, foco, textos alternativos, teclado e zoom. Liste no máximo 5 problemas por impacto e espere minha aprovação antes de corrigir.

**Resultado esperado:** diagnóstico priorizado, não uma reescrita automática.

### 15. Revisão final explicada

> Faça uma revisão final de `index.html`, `style.css` e `script.js`. Execute `npm run lint`, verifique dados genéricos e explique em linguagem iniciante as cinco partes mais importantes do meu código. Não altere `exemplo/`.

**Resultado esperado:** site validado e código que você consegue apresentar.

## Prompt de contenção

Use quando a IA sugerir mudanças grandes demais:

> Divida essa proposta em etapas pequenas. Não use código de `exemplo/`, não adicione frameworks, backend ou dependências e não invente conteúdo. Informe os arquivos afetados e implemente apenas a primeira etapa depois da minha confirmação.