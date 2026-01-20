export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export interface Task {
  id?: string;
  title: string;
  description: string;
  status: TaskStatus;
  isCompleted?: boolean; // Keep for backward compatibility
  createdAt?: Date;
  dueDate?: Date;
}
