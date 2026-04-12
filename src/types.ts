
export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum Category {
  WORK = 'WORK',
  PERSONAL = 'PERSONAL',
  HEALTH = 'HEALTH',
  FINANCE = 'FINANCE',
  OTHER = 'OTHER'
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface ActivityLog {
  id: string;
  action: string; // e.g. "created", "updated", "completed", "reopened"
  performedBy: string; // name of the user
  timestamp: string;
  details?: string;
}

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate?: string;
  createdAt: string;
  subTasks: SubTask[];
  activities?: ActivityLog[]; // Optional for backwards compatibility
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  byCategory: Record<Category, number>;
  byPriority: Record<Priority, number>;
}
