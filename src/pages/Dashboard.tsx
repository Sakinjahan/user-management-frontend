import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useGetTodosQuery, useCreateTodoMutation, useUpdateTodoMutation, useDeleteTodoMutation } from '../store/api/apiSlice';
import { showSuccessToast, showErrorToast } from '../components/ui/toast';
import Header from '../components/Header';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import StatsDashboard from '../components/StatsDashboard';
import { Todo, Priority, Category } from '../types';
import { Search, Loader2, Wifi, WifiOff, Target, CheckCircle, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | 'ALL'>('ALL');
  const [filterPriority, setFilterPriority] = useState<Priority | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'COMPLETED' | 'PENDING' | 'HIGH'>('ALL');

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      const container = scrollContainerRef.current;
      if (container) {
        const { scrollLeft, scrollWidth, clientWidth } = container;
        
        const scrollAmount = clientWidth / 3; // Scroll exactly one card (1/3 of container)

        if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isHovered]);
  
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

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const pending = total - completed;
    const highPriority = todos.filter(t => !t.completed && t.priority === Priority.HIGH).length;
    
    return { total, completed, pending, highPriority };
  }, [todos]);

  const displayedTodos = useMemo(() => {
    return todos.filter(todo => {
      if (statusFilter === 'COMPLETED') return todo.completed;
      if (statusFilter === 'PENDING') return !todo.completed;
      if (statusFilter === 'HIGH') return !todo.completed && todo.priority === Priority.HIGH;
      return true;
    });
  }, [todos, statusFilter]);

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
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-900 pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 pt-8 pb-12 space-y-8">
        
        {/* KPI Row (Dashboard Style) */}
        <div 
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          className="flex overflow-x-auto snap-x snap-mandatory pb-2 -mx-2 hide-scrollbar"
        >
          
          <button 
            onClick={() => setStatusFilter('ALL')}
            className={`min-w-full md:min-w-[33.333333%] px-2 shrink-0 snap-start text-left transition-all`}
          >
            <div className={`h-full glass-card bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border relative overflow-hidden group ${
              statusFilter === 'ALL' ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-slate-100 dark:border-slate-700/50 hover:border-indigo-200 dark:hover:border-indigo-800'
            }`}>
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-full blur-xl group-hover:bg-indigo-100 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 mb-2">
                  <Target className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Total Tasks</span>
                </div>
                <p className="text-4xl font-black text-slate-900 dark:text-white">{stats.total}</p>
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => setStatusFilter('COMPLETED')}
            className={`min-w-full md:min-w-[33.333333%] px-2 shrink-0 snap-start text-left transition-all`}
          >
            <div className={`h-full glass-card bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border relative overflow-hidden group ${
              statusFilter === 'COMPLETED' ? 'border-green-500 ring-2 ring-green-500/20' : 'border-slate-100 dark:border-slate-700/50 hover:border-green-200 dark:hover:border-green-800'
            }`}>
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-full blur-xl group-hover:bg-green-100 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Completed</span>
                </div>
                <p className="text-4xl font-black text-slate-900 dark:text-white">{stats.completed}</p>
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => setStatusFilter('PENDING')}
            className={`min-w-full md:min-w-[33.333333%] px-2 shrink-0 snap-start text-left transition-all`}
          >
            <div className={`h-full glass-card bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border relative overflow-hidden group ${
              statusFilter === 'PENDING' ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-slate-100 dark:border-slate-700/50 hover:border-amber-200 dark:hover:border-amber-800'
            }`}>
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-50 dark:bg-amber-900/20 rounded-full blur-xl group-hover:bg-amber-100 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-amber-500 dark:text-amber-400 mb-2">
                  <Clock className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Pending</span>
                </div>
                <p className="text-4xl font-black text-slate-900 dark:text-white">{stats.pending}</p>
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => setStatusFilter('HIGH')}
            className={`min-w-full md:min-w-[33.333333%] px-2 shrink-0 snap-start text-left transition-all`}
          >
            <div className={`h-full glass-card bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border relative overflow-hidden group ${
              statusFilter === 'HIGH' ? 'border-rose-500 ring-2 ring-rose-500/20' : 'border-slate-100 dark:border-slate-700/50 hover:border-rose-200 dark:hover:border-rose-800'
            }`}>
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-rose-50 dark:bg-rose-900/20 rounded-full blur-xl group-hover:bg-rose-100 transition-colors"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-rose-500 dark:text-rose-400 mb-2">
                  <Wifi className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">High Priority</span>
                </div>
                <p className="text-4xl font-black text-slate-900 dark:text-white">{stats.highPriority}</p>
              </div>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            
            {/* Task Controls Row */}
            <div className="flex flex-col md:flex-row items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700/50">
              <div className="relative flex-1 w-full min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all dark:text-white"
                />
              </div>
              
              <div className="flex w-full md:w-auto gap-2">
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value as any)}
                  className="flex-1 md:flex-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white"
                >
                  <option value="ALL">All Categories</option>
                  {Object.values(Category).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value as any)}
                  className="flex-1 md:flex-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white"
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
                todos={displayedTodos} 
                onToggle={handleToggleTodo} 
                onDelete={handleDeleteTodo} 
                onUpdate={handleUpdateTodo}
                isUpdating={isUpdating || isDeleting}
              />
            )}
          </div>
          
          <div className="lg:col-span-4 order-first lg:order-last space-y-8">
            <div className="glass-card bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-2 h-6 bg-indigo-600 dark:bg-indigo-500 rounded-full"></span>
                  New Task
                </h2>
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                  !isLoading ? 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20' : 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/20'
                }`}>
                  {!isLoading ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                  {!isLoading ? 'Cloud Synced' : 'Syncing...'}
                </div>
              </div>
              <TodoForm onSubmit={handleCreateTodo} isSubmitting={isCreating} />
            </div>

            <StatsDashboard todos={displayedTodos} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
