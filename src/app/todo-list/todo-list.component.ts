import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
  @Input() todoList: string[] = [];

  @Output() todoDeleted = new EventEmitter<number>();

  delete(index: number){
    this.todoDeleted.emit(index)
  }
}
