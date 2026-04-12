
import React from 'react';
import { Todo } from '../types';
import TodoItem from './TodoItem';
import { ClipboardList } from 'lucide-react';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  isUpdating?: boolean;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onUpdate, isUpdating = false }) => {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
        <ClipboardList className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-lg font-medium">No tasks found</p>
        <p className="text-sm">Try changing filters or adding a new task!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onToggle={onToggle} 
          onDelete={onDelete}
          onUpdate={onUpdate}
          isUpdating={isUpdating}
        />
      ))}
    </div>
  );
};

export default TodoList;
