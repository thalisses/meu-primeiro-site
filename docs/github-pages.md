# Publicação manual no GitHub Pages

O GitHub Pages publica os arquivos estáticos que estão na raiz da branch `main`. Este projeto não precisa de build nem de workflow de deploy.

## Antes de publicar

1. Personalize nome, biografia, e-mail, projetos e imagem.
2. Execute `npm run lint`.
3. Teste o site em desktop, celular e somente com teclado.
4. Confirme que nenhum token, senha ou dado privado está no repositório.
5. Envie as alterações para o GitHub:

```bash
git add .
git commit -m "Personaliza meu site"
git push origin main
```

Revise os arquivos em **Source Control** antes de executar `git add .`.

## Ative o GitHub Pages

1. Abra o repositório no GitHub.
2. Selecione **Settings**.
3. No menu lateral, abra **Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch** em **Source**.
5. Em **Branch**, selecione `main` e `/(root)`.
6. Clique em **Save**.

A publicação pode levar alguns minutos. Quando terminar, a página **Settings > Pages** exibirá a URL, normalmente no formato:

```text
https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/
```

## Valide a publicação

- Abra a URL em uma janela anônima.
- Confirme que CSS, JavaScript e imagem carregam.
- Teste os links e as interações.
- Abra a URL em um celular ou use o modo responsivo do navegador.

Após novos `git push` para `main`, aguarde o Pages publicar a atualização.

## Peça suporte à IA

> Oriente-me na publicação manual deste site estático pelo GitHub Pages usando a branch `main` e a pasta `/(root)`. Não crie GitHub Actions nem adicione dependências. Dê uma etapa por vez e, se algo falhar, peça a mensagem exata do erro antes de sugerir uma correção.

## Problemas comuns

**A opção Pages não aparece:** confirme que você tem permissão de administração no repositório. Em organizações ou repositórios privados, a disponibilidade também pode depender das políticas e do plano da conta.

**A página mostra 404:** confira se a fonte está em `main` e `/(root)`, se `index.html` está na raiz e se a publicação terminou.

**O site abre sem estilos:** use caminhos relativos como `style.css` ou `./assets/arquivo.svg`; caminhos iniciados por `/` podem apontar para o domínio, não para o repositório.

**A versão antiga continua visível:** aguarde alguns minutos e recarregue sem cache. Confira a execução mais recente em **Actions**.