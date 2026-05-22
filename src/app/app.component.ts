import { Component } from '@angular/core';
import { AddItemComponent } from './add-item/add-item.component';
import { TodoListComponent } from './todo-list/todo-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ AddItemComponent, TodoListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Todo';  

  todos: string[] = [];

  addToDo(newTodo: string){
    if(newTodo){
      this.todos.push(newTodo);
      console.log(this.todos);
    }
  }

  handleDeletedTodo(index: number){
    this.todos.splice(index, 1);
  }
}
