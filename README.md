# Projeto Desafio 5AATV

Repositório com implementação do desafio solicitado pela 5AATV.
Inclui uma aplicação Node.js simples com formulário de cadastro e testes BDD.

## Estrutura

- `src/` - servidor Express e lógica de backend.
- `public/` - páginas HTML (home, cadastro) e scripts de validação.
- `tests/` - features Cucumber e definições de passos.

## Instalação

```sh
npm install
```

## Execução

```sh
npm start
```

O servidor ficará disponível em `http://localhost:3000/`.

## Testes

Antes de rodar os testes, garanta que o servidor esteja ativo (`npm start`).

```sh
npm test
```

O comando utilizará `cucumber-js` para executar as features BDD com selenium.

> Nota: requer ChromeDriver instalado e acessível no PATH.

## Observações

- A validação de CPF duplicado é feita em memória com conjunto inicial.
- O fluxo de login LinkedIn é simulado com rota `/linkedin`.

## Licença

MIT
