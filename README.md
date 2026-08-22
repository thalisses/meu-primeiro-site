# Meu Primeiro Site com Codespaces + IA

Este repositório é uma página em branco para você criar um site pessoal do zero com HTML, CSS, JavaScript e apoio do GitHub Copilot Chat. A IA ajuda a planejar, programar e revisar; as ideias e decisões continuam sendo suas.

## O ponto de partida

Os três arquivos do exercício estão conectados, mas não entregam layout ou conteúdo pronto:

| Caminho | O que você vai construir |
| --- | --- |
| `index.html` | Conteúdo e estrutura semântica do seu site. |
| `style.css` | Cores, tipografia, espaçamento e layout. |
| `script.js` | Interações que fizerem sentido para sua ideia. |
| `assets/` | Suas imagens e outros recursos visuais. |

A pasta `exemplo/` contém uma possibilidade de resultado. Ela é somente uma referência: não copie seus arquivos para a raiz. Tente criar sua primeira versão antes de consultá-la para que seu site comece pelas suas próprias escolhas.

## Comece em até 10 minutos

### 1. Crie seu fork

1. No GitHub, abra este repositório.
2. No canto superior direito, selecione **Fork**.
3. Mantenha seu usuário como proprietário e escolha um nome para o repositório.
4. Selecione **Create fork**.
5. Confirme que a página aberta mostra seu usuário antes do nome do repositório.

O fork é sua cópia pessoal do projeto. É nele que você vai criar o site, salvar alterações e publicar o resultado sem modificar o repositório original.

### 2. Abra o Codespaces no seu fork

1. Dentro do seu fork, selecione **Code** > **Codespaces**.
2. Selecione **Create codespace on main**.
3. Aguarde o VS Code abrir no navegador e o terminal concluir `npm install`.

### 3. Abra a página em branco

1. Abra `index.html` no Explorer.
2. Clique com o botão direito dentro do arquivo.
3. Selecione **Open with Live Server**.
4. Quando a porta `5500` aparecer, selecione **Open in Browser**.

A tela deve estar vazia. Isso significa que o ambiente está funcionando e o espaço é seu.

Se a opção Live Server não aparecer, execute:

```bash
npm run dev
```

Depois, abra a porta `5500` no painel **Ports**. Para interromper o servidor, pressione `Ctrl+C`.

### 4. Abra o chat com IA

1. Selecione o ícone do Copilot na barra superior ou lateral.
2. Abra o **Chat** e escolha o modo **Agent**.
3. Envie o prompt de entrevista abaixo.
4. Responda às perguntas antes de autorizar qualquer código.

## Crie do zero em cinco etapas

Não envie todos os prompts ao mesmo tempo. Termine e teste uma etapa antes de começar a próxima.

### Etapa 1: descubra sua ideia

> Quero criar meu primeiro site pessoal do zero com HTML, CSS e JavaScript. Antes de escrever código, faça no máximo 7 perguntas curtas para descobrir meu objetivo, público, conteúdo, estilo visual, cores, imagens e contato. Não invente informações. Ao final, resuma minhas decisões e espere minha confirmação.

**Resultado esperado:** um briefing curto feito com suas respostas, sem alterações nos arquivos.

### Etapa 2: planeje a página

> Com base no briefing que confirmei, proponha as seções do meu site e a ordem de leitura. Explique em linguagem simples qual elemento HTML semântico representa cada seção. Ainda não escreva CSS nem JavaScript e espere minha aprovação.

**Resultado esperado:** um mapa da página que você entende e aprova.

### Etapa 3: construa o HTML

> Implemente somente a estrutura e o conteúdo aprovados em `index.html`. Use HTML semântico, um único `h1`, ordem lógica de títulos e textos alternativos adequados. Mantenha `style.css` e `script.js` vazios. Não use conteúdo do diretório `exemplo/` e não invente dados. Depois, explique como conferir o resultado no Live Server.

**Resultado esperado:** seu conteúdo aparece sem acabamento visual. Isso é correto nesta etapa.

### Etapa 4: crie o visual

> Use a skill `frontend-design` para criar em `style.css` uma direção visual coerente com meu briefing. Comece pelas variáveis de cor, tipografia, espaçamento e layout responsivo. Preserve o HTML aprovado, garanta contraste e foco visível e não copie o CSS de `exemplo/`. Explique as principais decisões para que eu possa alterá-las depois.

**Resultado esperado:** uma identidade visual própria que funciona em desktop e celular.

### Etapa 5: adicione uma interação útil

> Analise meu site e sugira no máximo 3 interações simples que realmente ajudem a navegação. Não escreva código até eu escolher uma. Depois, implemente apenas a escolhida em `script.js`, garantindo uso por teclado e sem adicionar bibliotecas.

**Resultado esperado:** JavaScript com propósito, escolhido por você.

## Como conversar bem com a IA

Um bom pedido informa contexto, objetivo, limites e resultado esperado. Também pede uma etapa pequena e verificável.

> Estou na etapa de HTML do meu site pessoal. Use apenas os fatos deste briefing: **[cole seu briefing]**. Altere somente `index.html`, explique a estrutura criada e não adicione estilos ou interações ainda.

Ao receber uma alteração:

1. Leia a explicação da IA.
2. Revise as diferenças nos arquivos.
3. Salve e teste no Live Server.
4. Peça explicação para qualquer trecho que você não entenda.
5. Só então avance para a próxima etapa.

## 15 prompts para evoluir o projeto

A biblioteca completa está em [prompts/site-pessoal-prompts.md](prompts/site-pessoal-prompts.md). Ela começa pela descoberta da ideia e avança até a revisão final, sempre com resultado esperado.

As categorias são:

1. Descoberta e planejamento.
2. Estrutura HTML.
3. Direção visual e responsividade.
4. Interações JavaScript.
5. Conteúdo e acessibilidade.

## Veja o exemplo sem transformar em molde

Depois de criar sua primeira versão, você pode abrir `exemplo/index.html` com o Live Server ou acessar `/exemplo/` no mesmo servidor.

Observe e pergunte:

- Como as seções foram organizadas?
- Como a hierarquia de títulos orienta a leitura?
- Como o layout muda em telas estreitas?
- Como foco, menu e tema foram tratados?
- O que você faria diferente para representar sua identidade?

O exemplo não é uma resposta correta nem um modelo obrigatório. Não altere os arquivos dentro de `exemplo/`; seu trabalho fica na raiz.

## Skills de design

As skills em `.agents/skills/` fornecem procedimentos especializados ao Copilot Chat:

- **frontend-design:** ajuda a transformar seu briefing em tipografia, cores, composição e responsividade próprias.
- **ui-ux-pro-max:** revisa fluxo, clareza, estados, teclado, contraste e ergonomia depois que uma versão já existe.

Digite `/frontend-design`, `/ui-ux-pro-max` ou mencione a skill no pedido. As skills orientam a IA, mas você continua responsável por decidir, revisar e testar.

## Limites para trabalhar com segurança

- Crie seu site apenas em `index.html`, `style.css`, `script.js` e `assets/`.
- Não altere nem copie `exemplo/`; use-o apenas para estudo.
- Peça uma mudança pequena por vez e confira o preview após cada etapa.
- Não compartilhe senhas, tokens, chaves de API ou dados pessoais sensíveis.
- Não adicione React, Vue, backend, banco de dados ou novas dependências neste módulo.
- Não aceite biografia, experiências, projetos, contatos ou resultados inventados pela IA.
- Antes de uma mudança ampla, peça a lista dos arquivos afetados e uma opção incremental.

## Verifique seu trabalho

Execute:

```bash
npm run lint
```

Depois, siga o [checklist básico de acessibilidade](docs/acessibilidade-basica.md) e confirme que:

- seu conteúdo usa apenas informações verdadeiras;
- todos os links apontam para o destino correto;
- as interações funcionam com mouse e teclado;
- a página continua legível em uma janela estreita;
- você consegue explicar as partes principais do código.

## Publique no GitHub Pages

Quando o site estiver revisado, siga o [guia de publicação manual](docs/github-pages.md). Publique a raiz do repositório, onde está o seu `index.html`, e não a pasta `exemplo/`.

Prompt opcional:

> Oriente-me passo a passo para publicar este site estático no GitHub Pages pela branch `main` e pasta raiz. Pare após cada etapa para eu confirmar o resultado. Não crie workflow nem automatize o deploy.

## Solução de problemas

**A tela está branca no início**

Esse é o resultado esperado. O `body` está vazio para você construir o site com a IA. Comece pela Etapa 1.

**A opção “Open with Live Server” não aparece**

Abra **Extensions**, procure `Live Server` e confirme que a extensão está habilitada. Como alternativa, execute `npm run dev`.

**A porta 5500 não abriu**

Abra o painel **Ports**, localize a porta `5500` e selecione o ícone de abrir no navegador. Se não existir, reinicie o comando de preview.

**As mudanças não aparecem**

Salve com `Cmd+S` ou `Ctrl+S`, atualize a página e confirme que você editou os arquivos da raiz, não os arquivos de `exemplo/`.

**CSS ou JavaScript não carregam**

Confirme que `index.html`, `style.css` e `script.js` estão na raiz e execute `npm run lint`.

## Comandos úteis

```bash
node --version
npm --version
npm install
npm run dev
npm run build
npm run lint
```