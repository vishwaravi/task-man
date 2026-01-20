import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskItemComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Input() currentFilter: 'all' | 'pending' | 'completed' = 'all';
  @Input() isEditing = false;

  @Output() filterChange = new EventEmitter<'all' | 'pending' | 'completed'>();
  @Output() toggleComplete = new EventEmitter<Task>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();

  onFilterChange(filter: 'all' | 'pending' | 'completed'): void {
    this.filterChange.emit(filter);
  }

  onToggleComplete(task: Task): void {
    this.toggleComplete.emit(task);
  }

  onEdit(task: Task): void {
    this.edit.emit(task);
  }

  onDelete(id: string): void {
    this.delete.emit(id);
  }
}
