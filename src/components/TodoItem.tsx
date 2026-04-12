
import React, { useState } from 'react';
import { Todo, Priority, SubTask, ActivityLog } from '../types';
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
  Tag,
  MessageSquare,
  Send
} from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo> & { customActivityMessage?: string }) => void;
  isUpdating?: boolean;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate, isUpdating = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState('');

  const priorityColors = {
    [Priority.LOW]: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    [Priority.MEDIUM]: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    [Priority.HIGH]: 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
    [Priority.URGENT]: 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400',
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

  const handleAddUpdateComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateMessage.trim()) return;
    
    // Uses the custom activity message attribute interceptor we defined in apiSlice
    onUpdate(todo.id, { customActivityMessage: updateMessage.trim() });
    setUpdateMessage('');
  };

  return (
    <div className={`glass-card bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:shadow-md dark:hover:shadow-slate-900/50 ${todo.completed ? 'opacity-75' : ''}`}>
      <div className="p-4 sm:p-5 flex items-start gap-4">
        <button 
          onClick={() => onToggle(todo.id)}
          className="mt-1 flex-shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-full"
          disabled={isUpdating}
        >
          {todo.completed ? (
            <CheckCircle className="w-6 h-6 text-green-500 fill-green-50 dark:fill-green-950" />
          ) : (
            <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 hover:text-indigo-500 dark:hover:text-indigo-400" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${priorityColors[todo.priority]}`}>
              {todo.priority}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              {todo.category}
            </span>
            {todo.subTasks.length > 0 && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                {todo.subTasks.filter(s => s.completed).length}/{todo.subTasks.length} Done
              </span>
            )}
          </div>
          
          <h3 className={`text-base font-semibold truncate ${todo.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
            {todo.title}
          </h3>
          
          {todo.description && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{todo.description}</p>
          )}

          <div className="flex items-center gap-4 mt-3 text-xs text-slate-400 dark:text-slate-500">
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
            className="p-2 text-indigo-500 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
            title="AI Breakdown"
          >
            {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          </button>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="px-5 pb-5 pt-0 border-t border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-900/20 rounded-b-2xl">
          <div className="mt-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Tag className="w-3 h-3" />
              Action Steps
            </h4>
            
            {todo.subTasks.length === 0 ? (
              <p className="text-sm text-slate-400 dark:text-slate-500 italic py-2">No subtasks yet. Click the magic wand to generate some!</p>
            ) : (
              <div className="space-y-2">
                {todo.subTasks.map(st => (
                  <div key={st.id} className="flex items-center justify-between gap-3 group">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => toggleSubTask(st.id)}
                        className={`transition-colors focus:outline-none ${st.completed ? 'text-green-500' : 'text-slate-300 dark:text-slate-600 hover:text-indigo-400'}`}
                      >
                        {st.completed ? <CheckCircle className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                      </button>
                      <span className={`text-sm ${st.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-600 dark:text-slate-300'}`}>
                        {st.title}
                      </span>
                    </div>
                    <button 
                      onClick={() => removeSubTask(st.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 dark:text-slate-500 hover:text-rose-400 transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Activity Log Section */}
            {(todo.activities && todo.activities.length > 0) || true ? (
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700/50">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Sparkles className="w-3 h-3" />
                    Updates & Activity
                  </h4>
                </div>

                {/* Add Custom Update Form */}
                <form onSubmit={handleAddUpdateComment} className="mb-6 flex gap-3 relative">
                  <div className="relative z-10 w-3 h-3 mt-3 rounded-full shrink-0 shadow-[0_0_0_4px_white] dark:shadow-[0_0_0_4px_#1e293b] bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex-1 flex gap-2">
                    <input 
                      type="text" 
                      value={updateMessage}
                      onChange={(e) => setUpdateMessage(e.target.value)}
                      placeholder="Post a custom update or note..."
                      className="flex-1 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <button 
                      type="submit" 
                      disabled={!updateMessage.trim() || isUpdating}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg px-3 py-2 transition-colors flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>

                {/* Activity List */}
                <div className="space-y-4 pt-2">
                  {todo.activities && todo.activities.slice().reverse().map((activity, index) => (
                    <div key={activity.id || index} className="flex gap-3 text-sm relative">
                      {/* Timeline line */}
                      {index < todo.activities!.length - 1 && (
                        <div className="absolute left-1.5 top-6 bottom-[-16px] w-[2px] bg-slate-100 dark:bg-slate-800"></div>
                      )}
                      
                      {/* Timeline dot */}
                      <div className="relative z-10 w-3 h-3 mt-1.5 rounded-full ring-4 ring-white dark:ring-slate-800 shrink-0 shadow-sm
                        ${activity.action === 'commented' ? 'bg-indigo-500' : 'bg-slate-400 dark:bg-slate-500'}
                      " />
                      
                      <div className="flex-1 overflow-hidden">
                        <div className="bg-slate-50 dark:bg-slate-800/80 rounded-xl p-3 border border-slate-100 dark:border-slate-700/50 shadow-sm relative">
                           {/* Add tiny message tail if it's a comment */}
                          {activity.action === 'commented' && (
                            <div className="absolute -left-1.5 top-3 w-3 h-3 bg-slate-50 dark:bg-slate-800/80 border-l border-b border-slate-100 dark:border-slate-700/50 transform rotate-45 rounded-sm"></div>
                          )}
                          <p className="text-slate-700 dark:text-slate-300">
                            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                              {activity.performedBy}
                            </span>{' '}
                            {activity.action === 'commented' ? (
                              <span className="text-slate-800 dark:text-white">{activity.details}</span>
                            ) : (
                              activity.details || `Task was ${activity.action}`
                            )}
                          </p>
                          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5 flex items-center gap-1 font-medium">
                            <Calendar className="w-3 h-3" />
                            {new Date(activity.timestamp).toLocaleString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              hour: 'numeric',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
