import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('открыт пустой список задач', async function () {
  await this.page.goto(this.baseURL);
  await expect(this.page.getByRole('textbox', { name: 'Новая задача' })).toBeVisible();
  await expect(this.page.locator('.list li')).toHaveCount(0);
});
When('пользователь вводит задачу {string}', async function (text) {
  await this.page.getByRole('textbox', { name: 'Новая задача' }).fill(text);
});
When('нажимает кнопку {string}', async function (name) {
  await this.page.getByRole('button', { name, exact: true }).click();
});
When('пользователь добавляет через Enter задачу {string}', async function (text) {
  const input = this.page.getByRole('textbox', { name: 'Новая задача' });
  await input.fill(text);
  await input.press('Enter');
  await expect(this.page.locator('.list').getByText(text, { exact: true })).toBeVisible();
});
When('отмечает выполненной задачу {string}', async function (text) {
  await this.page.getByRole('checkbox', { name: `Выполнено: ${text}`, exact: true }).check();
});
When('удаляет задачу {string}', async function (text) {
  await this.page.getByRole('button', { name: `Удалить: ${text}`, exact: true }).click();
});
When('перезагружает страницу', async function () {
  await this.page.reload();
});
Then('в списке видна задача {string}', async function (text) {
  await expect(this.page.locator('.list').getByText(text, { exact: true })).toBeVisible();
});
Then('задача {string} не отображается', async function (text) {
  await expect(this.page.locator('.list').getByText(text, { exact: true })).toHaveCount(0);
});
Then('счётчик показывает {string}', async function (text) {
  await expect(this.page.locator('.stats')).toHaveText(text);
});
Then('поле новой задачи пустое', async function () {
  await expect(this.page.getByRole('textbox', { name: 'Новая задача' })).toHaveValue('');
});
Then('показана ошибка {string}', async function (text) {
  await expect(this.page.locator('#form-error')).toHaveText(text);
});
Then('в списке {int} задач', async function (count) {
  await expect(this.page.locator('.list li')).toHaveCount(count);
});
