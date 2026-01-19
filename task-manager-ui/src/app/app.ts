import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task.service';
import { Task } from './models/task.model';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  tasks$ = new BehaviorSubject<Task[]>([]);
  filteredTasks$ = new BehaviorSubject<Task[]>([]);
  currentFilter: 'all' | 'pending' | 'completed' = 'all';

  newTask: Task = {
    title: '',
    description: '',
    isCompleted: false
  };
  editingTask: Task | null = null;
  isEditing = false;

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getAllTasks().subscribe({
      next: (tasks) => {
        this.tasks$.next(tasks);
        this.applyFilter();
      },
      error: (error) => console.error('Error loading tasks:', error)
    });
  }

  addTask(): void {
    if (this.newTask.title.trim()) {
      this.taskService.createTask(this.newTask).subscribe({
        next: () => {
          this.loadTasks();
          this.newTask = {
            title: '',
            description: '',
            isCompleted: false
          };
        },
        error: (error) => {
          console.error('Error creating task:', error);
        }
      });
    }
  }

  editTask(task: Task): void {
    this.isEditing = true;
    this.editingTask = { ...task };
  }

  updateTask(): void {
    if (this.editingTask && this.editingTask.id) {
      this.taskService.updateTask(this.editingTask.id, this.editingTask).subscribe({
        next: () => {
          this.loadTasks();
          this.cancelEdit();
        },
        error: (error) => {
          console.error('Error updating task:', error);
        }
      });
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editingTask = null;
  }

  toggleComplete(task: Task): void {
    if (task.id) {
      const updatedTask = { ...task, isCompleted: !task.isCompleted };
      this.taskService.updateTask(task.id, updatedTask).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (error) => {
          console.error('Error updating task:', error);
        }
      });
    }
  }

  deleteTask(id: string | undefined): void {
    if (id && confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (error) => {
          console.error('Error deleting task:', error);
        }
      });
    }
  }

  applyFilter(): void {
    const tasks = this.tasks$.value;
    let filtered = tasks;

    if (this.currentFilter === 'pending') {
      filtered = tasks.filter(task => !task.isCompleted);
    } else if (this.currentFilter === 'completed') {
      filtered = tasks.filter(task => task.isCompleted);
    }

    this.filteredTasks$.next(filtered);
  }

  setFilter(filter: 'all' | 'pending' | 'completed'): void {
    this.currentFilter = filter;
    this.applyFilter();
  }

  getDueDateStatus(task: Task): 'overdue' | 'due-soon' | 'normal' | null {
    if (!task.dueDate || task.isCompleted) return null;

    const dueDate = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'overdue';
    if (diffDays <= 3) return 'due-soon';
    return 'normal';
  }

  getDueDateText(task: Task): string {
    if (!task.dueDate) return '';

    const dueDate = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''}`;
    } else if (diffDays === 0) {
      return 'Due today';
    } else if (diffDays === 1) {
      return 'Due tomorrow';
    } else if (diffDays <= 3) {
      return `Due in ${diffDays} days`;
    }
    return `Due ${dueDate.toLocaleDateString()}`;
  }
}
