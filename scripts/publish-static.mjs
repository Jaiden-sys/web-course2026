import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const [task, buildPath] of [
  ['task8-9', 'dist'],
  ['task15-16', 'dist/todo-angular/browser'],
]) {
  const directory = path.join(root, task);
  const source = path.join(directory, buildPath);
  const destination = path.join(directory, 'published');
  await rm(destination, { recursive: true, force: true });
  await mkdir(destination, { recursive: true });
  await cp(source, destination, { recursive: true });
  if (task === 'task8-9') {
    await writeFile(
      path.join(destination, 'index.html'),
      await readFile(path.join(destination, 'source.html')),
    );
    await rm(path.join(destination, 'source.html'));
  }
  await writeFile(
    path.join(directory, 'index.html'),
    `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0; url=published/"><title>${task}</title></head><body><a href="published/">Открыть работу</a></body></html>\n`,
  );
  console.log(`${task}: production bundle copied to published/`);
}
