
import React, { useState } from 'react';
import { Todo, Priority, SubTask } from '../types';
import { GeminiService } from '../services/geminiService';
import { 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  CheckCircle, 
  Circle, 
  Loader2,
  Calendar,
  Tag
} from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  isUpdating?: boolean;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate, isUpdating = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const priorityColors = {
    [Priority.LOW]: 'bg-slate-100 text-slate-600',
    [Priority.MEDIUM]: 'bg-blue-50 text-blue-600',
    [Priority.HIGH]: 'bg-orange-50 text-orange-600',
    [Priority.URGENT]: 'bg-red-50 text-red-600',
  };

  const handleMagicBreakdown = async () => {
    setIsGenerating(true);
    try {
      const steps = await GeminiService.generateSubtasks(todo.title, todo.description);
      const newSubTasks: SubTask[] = steps.map(title => ({
        id: crypto.randomUUID(),
        title,
        completed: false
      }));
      onUpdate(todo.id, { subTasks: [...todo.subTasks, ...newSubTasks] });
      setIsExpanded(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleSubTask = (subTaskId: string) => {
    const updatedSubtasks = todo.subTasks.map(st => 
      st.id === subTaskId ? { ...st, completed: !st.completed } : st
    );
    onUpdate(todo.id, { subTasks: updatedSubtasks });
  };

  const removeSubTask = (subTaskId: string) => {
    onUpdate(todo.id, { subTasks: todo.subTasks.filter(st => st.id !== subTaskId) });
  };

  return (
    <div className={`glass-card rounded-2xl border border-slate-200 transition-all duration-300 hover:shadow-md ${todo.completed ? 'opacity-75' : ''}`}>
      <div className="p-4 sm:p-5 flex items-start gap-4">
        <button 
          onClick={() => onToggle(todo.id)}
          className="mt-1 flex-shrink-0 transition-colors"
          disabled={isUpdating}
        >
          {todo.completed ? (
            <CheckCircle className="w-6 h-6 text-green-500 fill-green-50" />
          ) : (
            <Circle className="w-6 h-6 text-slate-300 hover:text-indigo-500" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${priorityColors[todo.priority]}`}>
              {todo.priority}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
              {todo.category}
            </span>
            {todo.subTasks.length > 0 && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
                {todo.subTasks.filter(s => s.completed).length}/{todo.subTasks.length} Done
              </span>
            )}
          </div>
          
          <h3 className={`text-base font-semibold text-slate-900 truncate ${todo.completed ? 'line-through text-slate-400' : ''}`}>
            {todo.title}
          </h3>
          
          {todo.description && (
            <p className="text-sm text-slate-500 mt-1 line-clamp-1">{todo.description}</p>
          )}

          <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(todo.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleMagicBreakdown}
            disabled={isGenerating}
            className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"
            title="AI Breakdown"
          >
            {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          </button>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-rose-400 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="px-5 pb-5 pt-0 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
          <div className="mt-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Tag className="w-3 h-3" />
              Action Steps
            </h4>
            
            {todo.subTasks.length === 0 ? (
              <p className="text-sm text-slate-400 italic py-2">No subtasks yet. Click the magic wand to generate some!</p>
            ) : (
              <div className="space-y-2">
                {todo.subTasks.map(st => (
                  <div key={st.id} className="flex items-center justify-between gap-3 group">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => toggleSubTask(st.id)}
                        className={`transition-colors ${st.completed ? 'text-green-500' : 'text-slate-300'}`}
                      >
                        {st.completed ? <CheckCircle className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                      </button>
                      <span className={`text-sm ${st.completed ? 'line-through text-slate-400' : 'text-slate-600'}`}>
                        {st.title}
                      </span>
                    </div>
                    <button 
                      onClick={() => removeSubTask(st.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-rose-400 transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
