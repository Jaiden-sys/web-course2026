export interface Task {
  id: number;
  text: string;
  completed: boolean;
}
export class TodoModel {
  tasks: Task[] = [];
  private nextId = 1;
  add(text: string): boolean {
    const value = text.trim();
    if (!value) return false;
    this.tasks = [...this.tasks, { id: this.nextId++, text: value, completed: false }];
    return true;
  }
  toggle(id: number): void {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
  }
  remove(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
  select(filter: string): Task[] {
    return this.tasks.filter(
      (task) => filter === 'all' || (filter === 'completed' ? task.completed : !task.completed),
    );
  }
  get completed(): number {
    return this.tasks.filter((task) => task.completed).length;
  }
}
