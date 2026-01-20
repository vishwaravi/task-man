import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  @Input() tasks: Task[] = [];

  get total(): number {
    return this.tasks.length;
  }

  get pending(): number {
    return this.tasks.filter(t => t.status === 'pending').length;
  }

  get inProgress(): number {
    return this.tasks.filter(t => t.status === 'in-progress').length;
  }

  get completed(): number {
    return this.tasks.filter(t => t.status === 'completed').length;
  }

  get overdue(): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return this.tasks.filter(t => {
      if (!t.dueDate || t.status === 'completed') return false;
      const dueDate = new Date(t.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate < today;
    }).length;
  }

  get dueToday(): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return this.tasks.filter(t => {
      if (!t.dueDate || t.status === 'completed') return false;
      const dueDate = new Date(t.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate.getTime() === today.getTime();
    }).length;
  }
}
