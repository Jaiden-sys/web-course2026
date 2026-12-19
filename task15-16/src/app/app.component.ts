import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { TodoController } from './controller';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view.html',
})
export class AppComponent extends TodoController {
  constructor(todos: TodoService) {
    super(todos);
  }
}
