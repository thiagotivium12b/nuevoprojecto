# Web 03MC Project

Este é um projeto simples com front‑end e back‑end para cadastro de produtos.

## Pré‑requisitos

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- `npm` (instalado com o Node)

## Estrutura

```
package.json
server.js
public/
  index.html
  create.html
  style.css
web_03mc.db          # banco de dados SQLite, gerado automaticamente
```

## Como usar

1. Abra um terminal na pasta do projeto (`C:\Users\User\Documents\nuevo projecto`).
2. Instale dependências (só precisa fazer uma vez):
   ```powershell
   npm install
   ```
3. Inicie o servidor:
   ```powershell
   npm start            # ou ``node server.js``
   ```
   Você verá algo como:
   ```
   Opening SQLite database file at C:\Users\User\Documents\nuevo projecto\web_03mc.db
   Connected to SQLite database
   Server listening on http://localhost:3000
   ```
4. Abra o navegador e acesse `http://localhost:3000`.
   - A página inicial mostra a lista de produtos.
   - Clique em "Adicionar novo produto" para ir até o formulário de cadastro.
5. Sempre que você enviar o formulário, o servidor imprimirá no terminal a requisição e a inserção no banco de dados. Isso ajuda a confirmar que ele está funcionando.

## Resolução de problemas

- Se surgir um erro `Cannot find module 'express'` ou similar, execute `npm install` novamente.
- Se o servidor não iniciar ou fechar imediatamente, observe a mensagem no terminal; ela indicará o problema.
- Se quiser recomeçar com o banco de dados vazio, pare o servidor (`Ctrl+C`) e remova o arquivo `web_03mc.db`. O arquivo será recriado na próxima inicialização.
- Não abra os arquivos HTML diretamente no Explorer (`file://`); sempre acesse via `http://localhost:3000`.

## Tornando o site apresentável

O CSS já foi aprimorado com cores, layout responsivo e botões estilizados. As páginas usam uma classe `.container` centralizada e possuem aparência profissional básica. Você pode modificar `public/style.css` para ajustar cores ou adicionar seu próprio branding.

---

Se algum passo acima causar dúvidas ou se aparecer um erro específico, copie a mensagem e compartilhe para que possamos corrigi‑lo.