import React, { useState, useEffect } from 'react';
import { useGetTodosQuery, useCreateTodoMutation, useUpdateTodoMutation, useDeleteTodoMutation } from '../store/api/apiSlice';
import { showSuccessToast, showErrorToast } from '../components/ui/toast';
import Header from '../components/Header';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import StatsDashboard from '../components/StatsDashboard';
import { Todo, Priority, Category } from '../types';
import { Search, Loader2, Wifi, WifiOff } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | 'ALL'>('ALL');
  const [filterPriority, setFilterPriority] = useState<Priority | 'ALL'>('ALL');
  
  const { data: todos = [], isLoading, isError, refetch } = useGetTodosQuery({
    category: filterCategory !== 'ALL' ? filterCategory : undefined,
    priority: filterPriority !== 'ALL' ? filterPriority : undefined,
    search: searchQuery || undefined,
  });

  const [createTodo, { isLoading: isCreating }] = useCreateTodoMutation();
  const [updateTodo, { isLoading: isUpdating }] = useUpdateTodoMutation();
  const [deleteTodo, { isLoading: isDeleting }] = useDeleteTodoMutation();

  const handleCreateTodo = async (todoData: Omit<Todo, 'id' | 'createdAt' | 'subTasks'>) => {
    try {
      await createTodo({
        title: todoData.title,
        description: todoData.description,
        priority: todoData.priority,
        category: todoData.category,
        dueDate: todoData.dueDate,
        completed: false,
        subTasks: []
      }).unwrap();
      showSuccessToast('Task created successfully!');
    } catch (error) {
      console.error('Failed to create task:', error);
      showErrorToast('Failed to create task. Please try again.');
    }
  };

  const handleUpdateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      await updateTodo({ id, data: updates }).unwrap();
      showSuccessToast('Task updated successfully!');
    } catch (error) {
      console.error('Failed to update task:', error);
      showErrorToast('Failed to update task. Please try again.');
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await deleteTodo(id).unwrap();
      showSuccessToast('Task deleted successfully!');
    } catch (error) {
      console.error('Failed to delete task:', error);
      showErrorToast('Failed to delete task. Please try again.');
    }
  };

  const handleToggleTodo = async (id: string) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    try {
      await updateTodo({ id, data: { completed: !todo.completed } }).unwrap();
      showSuccessToast(`Task marked as ${todo.completed ? 'pending' : 'completed'}!`);
    } catch (error) {
      console.error('Failed to toggle task:', error);
      showErrorToast('Failed to update task. Please try again.');
    }
  };

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-destructive">Error loading tasks</h2>
          <p className="text-muted-foreground">Please check your connection and try again</p>
          <button 
            onClick={() => refetch()} 
            className="mt-4 btn-primary px-4 py-2 rounded-md"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
                New Task
              </h2>
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                !isLoading ? 'text-green-600 bg-green-50' : 'text-amber-600 bg-amber-50'
              }`}>
                {!isLoading ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                {!isLoading ? 'Cloud Synced' : 'Syncing...'}
              </div>
            </div>
            <TodoForm 
              onSubmit={handleCreateTodo} 
              isSubmitting={isCreating}
            />
          </div>

          <StatsDashboard todos={todos} />
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4 glass-card p-4 rounded-xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
            
            <div className="flex gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="ALL">All Categories</option>
                {Object.values(Category).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="ALL">All Priorities</option>
                {Object.values(Priority).map(pri => (
                  <option key={pri} value={pri}>{pri}</option>
                ))}
              </select>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <Loader2 className="w-10 h-10 animate-spin mb-4 text-indigo-500" />
              <p>Fetching tasks from server...</p>
            </div>
          ) : (
            <TodoList 
              todos={todos} 
              onToggle={handleToggleTodo} 
              onDelete={handleDeleteTodo}
              onUpdate={handleUpdateTodo}
              isUpdating={isUpdating || isDeleting}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;