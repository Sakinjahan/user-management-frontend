
import { Todo } from '../types';

const API_BASE_URL = '/api'; // Assumes proxy or same-domain deployment

export class TodoService {
  /**
   * Fetch all tasks from the backend with current filters
   */
  static async fetchAll(filters: { category?: string, priority?: string, search?: string } = {}): Promise<Todo[]> {
    const params = new URLSearchParams(filters as any).toString();
    const response = await fetch(`${API_BASE_URL}/todos?${params}`);
    if (!response.ok) throw new Error('Failed to fetch todos');
    const data = await response.json();
    
    // Transform Mongo _id to id for frontend compatibility
    return data.map((t: any) => ({ ...t, id: t._id }));
  }

  /**
   * Create a new task in MongoDB
   */
  static async create(todo: Omit<Todo, 'id' | 'createdAt'>): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    });
    if (!response.ok) throw new Error('Failed to create todo');
    const data = await response.json();
    return { ...data, id: data._id };
  }

  /**
   * Update an existing task
   */
  static async update(id: string, updates: Partial<Todo>): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update todo');
    const data = await response.json();
    return { ...data, id: data._id };
  }

  /**
   * Delete a task from MongoDB
   */
  static async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete todo');
  }

  /**
   * Helper to toggle completion status
   */
  static async toggleComplete(id: string, currentStatus: boolean): Promise<Todo> {
    return this.update(id, { completed: !currentStatus });
  }
}
