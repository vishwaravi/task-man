import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskListComponent } from '../../components/task-list/task-list.component';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.css'
})
export class TasksPageComponent implements OnInit {
  tasks = signal<Task[]>([]);

  statusFilter = signal<'all' | 'pending' | 'in-progress' | 'completed'>('all');

  isModalOpen = signal(false);
  editingTaskId = signal<string | null>(null);
  draftTask = signal<Task>(this.createEmptyTask());

  isEditing = computed(() => this.editingTaskId() !== null);
  filteredTasks = computed(() => {
    const tasks = this.tasks() ?? [];
    const filter = this.statusFilter();

    let filtered = tasks;

    if (filter !== 'all') {
      filtered = filtered.filter(task => task.status === filter);
    }

    return filtered;
  });

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getAllTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks ?? []);
      },
      error: (error) => console.error('Error loading tasks:', error)
    });
  }

  openCreateTask(): void {
    this.editingTaskId.set(null);
    this.draftTask.set(this.createEmptyTask());
    this.isModalOpen.set(true);
  }

  openEditTask(task: Task): void {
    this.editingTaskId.set(task.id ?? null);
    this.draftTask.set({ ...task });
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.editingTaskId.set(null);
  }

  onTaskSubmit(task: Task): void {
    if (!task.title?.trim()) return;

    if (this.isEditing()) {
      this.updateTask(task);
      return;
    }

    this.addTask(task);
  }

  addTask(task: Task): void {
    this.taskService.createTask(task).subscribe({
      next: () => {
        this.loadTasks();
        this.closeModal();
      },
      error: (error) => {
        console.error('Error creating task:', error);
      }
    });
  }

  updateTask(task: Task): void {
    if (!task.id) return;

    this.taskService.updateTask(task.id, task).subscribe({
      next: () => {
        this.loadTasks();
        this.closeModal();
      },
      error: (error) => {
        console.error('Error updating task:', error);
      }
    });
  }

  toggleComplete(task: Task): void {
    if (task.id) {
      // Cycle through statuses: pending -> in-progress -> completed -> pending
      let newStatus: 'pending' | 'in-progress' | 'completed';
      if (task.status === 'pending') {
        newStatus = 'in-progress';
      } else if (task.status === 'in-progress') {
        newStatus = 'completed';
      } else {
        newStatus = 'pending';
      }
      
      const updatedTask = { ...task, status: newStatus };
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

  setFilter(filter: 'all' | 'pending' | 'in-progress' | 'completed'): void {
    this.statusFilter.set(filter);
  }

  private createEmptyTask(): Task {
    return {
      title: '',
      description: '',
      status: 'pending'
    };
  }
}
