const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { Builder, By, until } = require('selenium-webdriver');
const chai = require('chai');
const expect = chai.expect;

let driver;

Before(async function() {
  driver = await new Builder().forBrowser('chrome').build();
});

After(async function() {
  if (driver) {
    await driver.quit();
  }
});

Given('o usuário está na página inicial {string}', async function (url) {
  await driver.get(url);
});

When('o usuário clica no botão {string}', async function (buttonText) {
  const btn = await driver.findElement(By.xpath(`//button[text()="${buttonText}"]`));
  await btn.click();
});

Then('a primeira tela de cadastro com campos obrigatórios é exibida', async function () {
  await driver.wait(until.elementLocated(By.id('formCadastro')), 5000);
  const nome = await driver.findElement(By.id('nome'));
  expect(await nome.isDisplayed()).to.be.true;
});

Given('a tela de cadastro está disponível', async function () {
  await driver.wait(until.elementLocated(By.id('formCadastro')), 5000);
});

When('o candidato preenche todos os campos corretamente', async function (dataTable) {
  const data = dataTable.rowsHash();
  await driver.findElement(By.id('nome')).sendKeys(data['Nome']);
  await driver.findElement(By.id('email')).sendKeys(data['E-mail']);
  await driver.findElement(By.id('cpf')).sendKeys(data['CPF']);
  await driver.findElement(By.id('telefone')).sendKeys(data['Telefone']);
});

When('clica em {string}', async function(buttonText) {
  const btn = await driver.findElement(By.xpath(`//button[text()="${buttonText}"]`));
  await btn.click();
});

Then('o sistema confirma o registro e avança para a próxima etapa', async function () {
  // our demo just alerts, so we'll wait for alert
  await driver.wait(until.alertIsPresent(), 5000);
  const alert = await driver.switchTo().alert();
  const text = await alert.getText();
  expect(text).to.include('Cadastro realizado');
  await alert.accept();
});

When('o candidato deixa o campo {string} em branco', async function(field) {
  // nothing to do; verify blank
});

Then('o campo {string} exibe mensagem de erro {string}', async function(field, message) {
  const err = await driver.findElement(By.id('err-' + field.toLowerCase()));
  expect(await err.getText()).to.equal(message);
});

When('o candidato digita {string} em {string}', async function(value, field) {
  const id = field.toLowerCase().replace(/[^a-z]/g, '');
  await driver.findElement(By.id(id)).clear();
  await driver.findElement(By.id(id)).sendKeys(value);
});

When('o candidato informa um CPF existente {string}', async function(cpf) {
  await driver.findElement(By.id('cpf')).clear();
  await driver.findElement(By.id('cpf')).sendKeys(cpf);
});

Then('o sistema alerta {string} e impede o cadastro', async function(message) {
  const err = await driver.findElement(By.id('err-cpf'));
  expect(await err.getText()).to.equal(message);
});

Then('ele é redirecionado para a URL da autenticação LinkedIn', async function () {
  await driver.wait(until.urlContains('/linkedin'), 5000);
});

Then('após autorização é retornado ao site logado', async function () {
  // simulate by visiting with success param
  await driver.get('http://localhost:3000/linkedin?success=true');
  const body = await driver.findElement(By.tagName('body')).getText();
  expect(body).to.include('bem sucedido');
});

When('nega a permissão de acesso no LinkedIn', async function () {
  await driver.get('http://localhost:3000/linkedin?error=denied');
});

Then('o sistema permanece na tela de cadastro e exibe {string}', async function(message) {
  // in our simplistic implementation we don't handle; we'll assert by checking body text
  const body = await driver.findElement(By.tagName('body')).getText();
  expect(body).to.include(message);
});

When('ocorre erro de rede ou URL inválida', async function () {
  await driver.get('http://localhost:3000/linkedin?error=network');
});

Then('o sistema mostra mensagem {string}', async function(message) {
  const body = await driver.findElement(By.tagName('body')).getText();
  expect(body).to.include(message);
});
