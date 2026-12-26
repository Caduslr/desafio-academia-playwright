# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma pela Tela e via API [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Cenários do Desafio Playwright + Cucumber da accenture

Depósito de valor automatizado pela Tela
Depósito de valor automatizado via API

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` "USUARIO_EMAIL= e USUARIO_SENHA=" para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test -- --grep "@desafio"`
5. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`

