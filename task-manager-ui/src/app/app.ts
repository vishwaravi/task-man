import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from './services/task.service';
import { Task } from './models/task.model';
import { BehaviorSubject } from 'rxjs';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, TaskFormComponent, TaskListComponent],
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

  onTaskSubmit(task: Task): void {
    if (this.isEditing) {
      this.updateTask(task);
    } else {
      this.addTask(task);
    }
  }

  addTask(task: Task): void {
    if (task.title.trim()) {
      this.taskService.createTask(task).subscribe({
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

  updateTask(task: Task): void {
    if (task.id) {
      this.taskService.updateTask(task.id, task).subscribe({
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

  deleteTask(id: string): void {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (error) => {
        console.error('Error deleting task:', error);
      }
    });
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
}
