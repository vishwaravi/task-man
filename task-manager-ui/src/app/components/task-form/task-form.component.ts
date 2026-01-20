import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
  @Input() isEditing = false;
  @Input() showCancel = true;
  @Input() task: Task = {
    title: '',
    description: '',
    status: 'pending'
  };

  @Output() taskSubmit = new EventEmitter<Task>();
  @Output() cancel = new EventEmitter<void>();

  onSubmit(): void {
    if (this.task.title.trim()) {
      this.taskSubmit.emit({ ...this.task });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
