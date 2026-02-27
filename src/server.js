const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '../public')));

// in-memory "database" of CPFs already registered
const registeredCpfs = new Set(['123.456.789-10']);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/cadastro', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/cadastro.html'));
});

app.post('/cadastro', (req, res) => {
  const { nome, email, cpf, telefone } = req.body;
  // simple validation server-side as well
  const errors = {};
  if (!nome) errors.nome = 'Campo obrigatório';
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = 'Formato inválido';
  if (!cpf || !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) errors.cpf = 'Formato inválido';
  if (!telefone || !/^\(\d{2}\)\s?9?\d{4}-\d{4}$/.test(telefone)) errors.telefone = 'Formato inválido';
  if (cpf && registeredCpfs.has(cpf)) errors.cpf = 'CPF já cadastrado';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ errors });
  }

  registeredCpfs.add(cpf);
  return res.json({ message: 'Cadastro realizado' });
});

app.get('/linkedin', (req, res) => {
  // simulate linkedin redirect logic
  // query params: success=true/false or error
  const { success, error } = req.query;
  if (error) {
    return res.status(500).send('Erro ao conectar-se ao LinkedIn');
  }
  if (success === 'true') {
    return res.send('Login via LinkedIn bem sucedido.');
  }
  // default: show a dummy page with authorization choices
  res.send(`<html><body><h1>LinkedIn Auth</h1><a href="/linkedin?success=true">Authorize</a> <a href="/linkedin?error=denied">Deny</a></body></html>`);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
