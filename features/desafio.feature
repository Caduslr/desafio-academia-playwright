# language: pt
@desafio 
Funcionalidade: Deposito na plataforma Banco QA
    Como aluno da academia
    quero acessar a plataforma com meu usuário
    para testar o deposito em dinheiro

    Contexto: 
     Dado que acesso a plataforma
     E faço login com o meu usuário do arquivo .env

    Cenário: Deposito com sucesso
     Quando acesso a plataforma banco QA
     E deposito 100$ na conta
     Então vejo a mensagem "Saldo adicionado com sucesso."
    