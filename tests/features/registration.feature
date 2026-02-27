Feature: Tela de cadastro de candidato
  Como candidato
  Quero ver a primeira tela de cadastro ao clicar em "Cadastre-se"
  Para poder registrar meus dados e, opcionalmente, usar LinkedIn

  Background:
    Given o usuário está na página inicial "http://localhost:3000/"

  Scenario: Acessar a tela de cadastro
    When o usuário clica no botão "Cadastre-se"
    Then a primeira tela de cadastro com campos obrigatórios é exibida

  Scenario: Cadastro com dados válidos
    Given a tela de cadastro está disponível
    When o candidato preenche todos os campos corretamente
      | Nome       | João Silva               |
      | E-mail     | joao.silva@example.com   |
      | CPF        | 123.456.789-10           |
      | Telefone   | (11) 91234-5678          |
    And clica em "Enviar"
    Then o sistema confirma o registro e avança para a próxima etapa

  Scenario: Campos obrigatórios faltando
    Given a tela de cadastro está disponível
    When o candidato deixa o campo "E-mail" em branco
    And clica em "Enviar"
    Then o campo "E-mail" exibe mensagem de erro "Campo obrigatório"

  Scenario: Formato inválido de e-mail
    Given a tela de cadastro está disponível
    When o candidato digita "joao.silva" em "E-mail"
    And clica em "Enviar"
    Then o campo "E-mail" exibe mensagem "Formato inválido"

  Scenario: Formato inválido de CPF
    Given a tela de cadastro está disponível
    When o candidato digita "123.456.789-XX" em "CPF"
    And clica em "Enviar"
    Then o campo "CPF" exibe mensagem "Formato inválido"

  Scenario: Formato inválido de telefone
    Given a tela de cadastro está disponível
    When o candidato digita "99999" em "Telefone"
    And clica em "Enviar"
    Then o campo "Telefone" exibe mensagem "Formato inválido"

  Scenario: CPF já cadastrado
    Given a tela de cadastro está disponível
    When o candidato informa um CPF existente "123.456.789-10"
    And clica em "Enviar"
    Then o sistema alerta "CPF já cadastrado" e impede o cadastro

  Scenario: Login via LinkedIn com sucesso
    Given a tela de cadastro está disponível
    When o candidato clica no botão "LinkedIn"
    Then ele é redirecionado para a URL da autenticação LinkedIn
    And após autorização é retornado ao site logado

  Scenario: Login via LinkedIn com falha - não autorizado
    Given a tela de cadastro está disponível
    When o candidato clica no botão "LinkedIn"
    And nega a permissão de acesso no LinkedIn
    Then o sistema permanece na tela de cadastro e exibe "Login não autorizado"

  Scenario: Login via LinkedIn com falha - erro de redirecionamento
    Given a tela de cadastro está disponível
    When o candidato clica no botão "LinkedIn"
    And ocorre erro de rede ou URL inválida
    Then o sistema mostra mensagem "Erro ao conectar-se ao LinkedIn"