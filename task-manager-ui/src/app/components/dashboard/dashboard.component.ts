import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

interface DashboardStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
  dueToday: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  tasks = input<Task[]>([]);

  stats = computed<DashboardStats>(() => {
    const tasks = this.tasks() ?? [];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const total = tasks.length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const completed = tasks.filter(t => t.status === 'completed').length;

    const overdue = tasks.filter(t => {
      if (!t.dueDate || t.status === 'completed') return false;
      const dueDate = new Date(t.dueDate);
      if (isNaN(dueDate.getTime())) return false;
      dueDate.setHours(0, 0, 0, 0);
      return dueDate.getTime() < today.getTime();
    }).length;

    const dueToday = tasks.filter(t => {
      if (!t.dueDate || t.status === 'completed') return false;
      const dueDate = new Date(t.dueDate);
      if (isNaN(dueDate.getTime())) return false;
      dueDate.setHours(0, 0, 0, 0);
      return dueDate.getTime() === today.getTime();
    }).length;

    return {
      total,
      pending,
      inProgress,
      completed,
      overdue,
      dueToday
    };
    
  });
}
