import { TodoService } from './todo.service';
import { Task } from './model';
export class TodoController {
  text = '';
  error = '';
  filter = 'all';
  constructor(public todos: TodoService) {}
  get visible(): Task[] {
    return this.todos.select(this.filter);
  }
  get completed(): number {
    return this.todos.completed;
  }
  add(): void {
    if (this.todos.add(this.text)) {
      this.text = '';
      this.error = '';
    } else this.error = 'Введите текст задачи.';
  }
  toggle(id: number): void {
    this.todos.toggle(id);
  }
  remove(id: number): void {
    this.todos.remove(id);
  }
  setFilter(value: string): void {
    this.filter = value;
  }
  trackById(index: number, task: Task): number {
    return task.id;
  }
}
