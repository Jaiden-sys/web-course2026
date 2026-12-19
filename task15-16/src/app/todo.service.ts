import { Injectable } from '@angular/core';
import { TodoModel } from './model';
export type { Task } from './model';
// Angular supplies one shared model through dependency injection.
@Injectable({ providedIn: 'root' })
export class TodoService extends TodoModel {}
