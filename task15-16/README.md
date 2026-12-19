# Лабораторные 15–16 · Angular и защита

Из корня: `npm ci`, `npm run dev --workspace=task15-16`, открыть http://localhost:4200. Production: `npm run build --workspace=task15-16`. Используется Angular 20: в нём доступны требуемые заданием *ngFor и *ngIf.

В React список принадлежит контроллеру-hook, подключённому в App, а дочерние компоненты меняют его через callbacks в props. Здесь массив и методы вынесены в TodoService, который Angular внедряет в конструктор компонента. [(ngModel)] связывает поле и text в обе стороны; в React аналогичный ввод требует value и onChange. Пустое состояние показано через *ngIf, задачи — через *ngFor с trackBy по id.

Для GitHub Pages сохранена production-сборка в published/. index.html перенаправляет на неё; обновление сборки — npm run publish:static из корня.

## Разделение MVC

`src/app/model.ts` — данные и правила; `todo.service.ts` предоставляет модель через DI; `controller.ts` — действия; `view.html` — Angular-шаблон; `app.component.ts` связывает слои. DOM обновляет Angular.

Одна папка на два занятия: 15 — Angular Todo, 16 — демонстрация и защита. Материалы находятся в [defense/README.md](defense/README.md) и [defense/CODE_GUIDE.md](defense/CODE_GUIDE.md); открыть их можно по ссылке «Материалы защиты» в подвале приложения. Одна карточка в каталоге открывает готовый Angular Todo.
