import { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';

let server;
let browser;
let baseURL;
setDefaultTimeout(15000);

// Собственный сервер на свободном порту: ручной запуск и рабочая база не нужны.
BeforeAll({ timeout: 60000 }, async function () {
  server = await createServer({
    root: fileURLToPath(new URL('../../../task8-9', import.meta.url)),
    server: { host: '127.0.0.1', port: 0, open: false },
  });
  await server.listen();
  baseURL = `http://127.0.0.1:${server.httpServer.address().port}/source.html`;
  browser = await chromium.launch({ headless: process.env.BDD_HEADED !== '1' });
});

Before(async function () {
  // Новый контекст изолирует cookies/localStorage каждого сценария.
  this.context = await browser.newContext({ reducedMotion: 'reduce' });
  this.page = await this.context.newPage();
  this.baseURL = baseURL;
});

After(async function ({ result }) {
  try {
    if (result?.status === Status.FAILED && this.page) {
      await this.attach(await this.page.screenshot(), 'image/png');
    }
  } finally {
    await this.context?.close();
  }
});

AfterAll(async function () {
  try {
    await browser?.close();
  } finally {
    await server?.close();
  }
});
