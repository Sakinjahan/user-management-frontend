
export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export enum Category {
  WORK = 'work',
  PERSONAL = 'personal',
  HEALTH = 'health',
  FINANCE = 'finance',
  OTHER = 'other'
}

export type TaskStatus = 'pending' | 'completed' | 'paused';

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

export interface UserSummary {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  avatar: string | null;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  category: Category;
  dueDate?: string;
  progress: number;
  createdBy: string | UserSummary;
  assignedTo: Array<string | UserSummary>;
  createdAt: string;
  updatedAt: string;
}

// For backwards compatibility with existing code
export interface Todo extends Task {
  id?: string;
  completed?: boolean;
}

export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  avatar: string | null;
  createdAt?: string;
}

export interface Team {
  _id: string;
  name: string;
  users: UserSummary[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// Auth API Types
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
}

export interface AuthSuccessResponse {
  success: true;
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface RefreshSuccessResponse {
  success: true;
  accessToken: string;
}

export interface LogoutSuccessResponse {
  success: true;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RefreshPayload {
  refreshToken: string;
}


export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  byCategory: Record<Category, number>;
  byPriority: Record<Priority, number>;
}
