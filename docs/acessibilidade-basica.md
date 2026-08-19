# Checklist básico de acessibilidade

Use este checklist antes de publicar. Marque cada item somente depois de verificar no preview.

## Semântica

- [ ] O elemento `html` informa `lang="pt-BR"`.
- [ ] A página possui `header`, `nav`, `main` e `footer` com funções claras.
- [ ] Existe apenas um `h1`, e os demais títulos seguem uma ordem lógica.
- [ ] Links navegam para destinos; botões executam ações.
- [ ] Campos de formulário, se existirem, possuem `label` associado.

## Imagens e conteúdo

- [ ] Imagens informativas possuem texto `alt` curto e equivalente à informação visual.
- [ ] Imagens decorativas usam `alt=""`.
- [ ] O conteúdo não depende somente de cor, forma ou posição para ser entendido.
- [ ] Links têm texto que explica o destino fora do contexto imediato.

## Contraste e leitura

- [ ] Textos comuns têm contraste mínimo de `4.5:1` com o fundo.
- [ ] Textos grandes têm contraste mínimo de `3:1` com o fundo.
- [ ] O zoom do navegador em 200% não esconde conteúdo nem exige rolagem horizontal.
- [ ] O texto continua legível em uma tela de aproximadamente 320 px de largura.

Use uma ferramenta de contraste do navegador ou do sistema para medir as combinações de cores. Não confie apenas na percepção visual.

## Teclado

- [ ] Todas as ações funcionam usando somente `Tab`, `Shift+Tab`, `Enter`, `Espaço` e setas quando aplicável.
- [ ] A ordem de foco acompanha a ordem visual e de leitura.
- [ ] O indicador de foco é visível em links, botões e campos.
- [ ] O foco nunca fica preso em um componente.
- [ ] O link “Pular para o conteúdo” aparece ao receber foco e funciona.

## Como testar

1. Recarregue a página e não use o mouse.
2. Pressione `Tab` repetidamente e acompanhe o foco.
3. Acione o menu, o seletor de tema e todos os links pelo teclado.
4. Aumente o zoom para 200% e repita o fluxo principal.
5. Ative o modo de alto contraste ou altere o tema do sistema, se disponível.
6. Registre os itens reprovados e corrija um por vez.

## Registro do seu site

O ponto de partida é vazio, portanto estes itens devem ser avaliados depois que você criar sua página:

- [ ] Estrutura semântica e idioma definidos.
- [ ] Imagens com alternativas textuais adequadas.
- [ ] Paleta com contraste de leitura verificado.
- [ ] Interações operáveis por teclado.
- [ ] Foco visível em todos os controles.
- [ ] Preferência por movimento reduzido respeitada quando houver animações.

Esta é uma verificação básica para aprendizagem, não uma auditoria completa de conformidade com WCAG.