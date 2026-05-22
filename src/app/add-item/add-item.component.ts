import { Component , EventEmitter, Output} from '@angular/core';
import { ReactiveFormsModule, FormControl} from '@angular/forms';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-item.component.html',
  styleUrl: './add-item.component.css'
})
export class AddItemComponent {
  newTask = new FormControl('');

  @Output() newTodo = new EventEmitter<string>()

  submitTodo(){
    const task = this.newTask.value?.trim();

    if(task){
      this.newTodo.emit(task);
      console.log(task);
      this.newTask.setValue('');
    }
  }
}
