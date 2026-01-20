import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskListComponent } from '../../components/task-list/task-list.component';

type StatusFilter = 'all' | 'pending' | 'in-progress' | 'completed';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.css'
})
export class TasksPageComponent implements OnInit {
  isModalOpen = false;
  editingTaskId: string | null = null;
  draftTask: Task = this.createEmptyTask();

  private statusFilterSubject = new BehaviorSubject<StatusFilter>('all');
  
  tasks$!: Observable<Task[]>;
  filteredTasks$!: Observable<Task[]>;

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.tasks$ = this.taskService.getAllTasks().pipe(
      map(tasks => tasks ?? []),
      shareReplay(1)
    );

    this.filteredTasks$ = combineLatest([this.tasks$, this.statusFilterSubject]).pipe(
      map(([tasks, filter]) => filter === 'all' ? tasks : tasks.filter(t => t.status === filter))
    );
  }

  get isEditing(): boolean {
    return this.editingTaskId !== null;
  }

  get statusFilter(): StatusFilter {
    return this.statusFilterSubject.value;
  }

  setFilter(filter: StatusFilter): void {
    this.statusFilterSubject.next(filter);
  }

  openCreateTask(): void {
    this.editingTaskId = null;
    this.draftTask = this.createEmptyTask();
    this.isModalOpen = true;
  }

  openEditTask(task: Task): void {
    this.editingTaskId = task.id ?? null;
    this.draftTask = { ...task };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.editingTaskId = null;
  }

  onTaskSubmit(task: Task): void {
    if (!task.title?.trim()) return;

    if (this.isEditing) {
      this.updateTask(task);
      return;
    }

    this.addTask(task);
  }

  addTask(task: Task): void {
    this.taskService.createTask(task).subscribe({
      next: () => {
        this.closeModal();
        this.ngOnInit();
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
        this.closeModal();
        this.ngOnInit();
      },
      error: (error) => {
        console.error('Error updating task:', error);
      }
    });
  }

  toggleComplete(task: Task): void {
    if (task.id) {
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
          this.ngOnInit();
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
        this.ngOnInit();
      },
      error: (error) => {
        console.error('Error deleting task:', error);
      }
    });
  }

  private createEmptyTask(): Task {
    return {
      title: '',
      description: '',
      status: 'pending'
    };
  }
}
