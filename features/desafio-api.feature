# language: pt
@desafio
Funcionalidade: API da plataforma Testa aí QA
  Como QA
  Quero testar a API sem abrir o navegador
  Para validar as regras de forma rápida

  Cenário: Deposito de valor com o status 201 sucesso
    Dado faço o login pela API com o usuario .env
    Quando o usuario deposita 100$ via API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."