import api from '../api/axios';

export interface DashboardSummary {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  weeklyPerformance: Array<{
    day: string;
    completed: number;
    pending: number;
  }>;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  progress: number;
  project: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  assignees: Array<{
    name: string;
    role?: string;
    isActive?: boolean;
  }>;
}

export const dashboardService = {
  getSummary: async (): Promise<DashboardSummary> => {
    const { data } = await api.get('/dashboard/summary');
    return data;
  },

  getRecentTasks: async (): Promise<Task[]> => {
    const { data } = await api.get('/dashboard/tasks/recent');
    return data;
  },

  getTasksByFilter: async (filter: 'all' | 'new' | 'challenged'): Promise<Task[]> => {
    const { data } = await api.get(`/dashboard/tasks?filter=${filter}`);
    return data;
  },
};
