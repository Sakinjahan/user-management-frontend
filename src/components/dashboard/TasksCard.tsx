import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';
import { AvatarGroup } from './Avatar';
import { useGetTodosQuery } from '../../store/api/apiSlice';
import { CheckCircle, Clock, PauseCircle } from 'lucide-react';
import { TaskDetailsModal } from './TaskDetailsModal';
import type { Task } from '../../types';

export const TasksCard: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'pending' | 'completed' | 'paused'>('ALL');
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: todos = [], isLoading } = useGetTodosQuery({
    status: filter === 'ALL' ? undefined : filter
  });

  // Calculate total progress from all tasks, but use pending/completed for overall percentage
  const completedCount = todos.filter(t => t.status === 'completed').length;
  const totalProgress = todos.length > 0 ? (completedCount / todos.length) * 100 : 0;

  const statusIcons: Record<string, React.ReactNode> = {
    completed: <CheckCircle className="w-4 h-4" />,
    pending: <Clock className="w-4 h-4" />,
    paused: <PauseCircle className="w-4 h-4" />
  };

  const handleTaskClick = (task: Task) => {
    // Transform task data to match modal interface
    const taskDetails = {
      id: task._id,
      title: task.title,
      description: task.description || '',
      status: task.status,
      progress: task.progress,
      project: task.category,
      dueDate: task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date',
      createdDate: new Date(task.createdAt).toLocaleDateString(),
      priority: task.priority,
      assignees: Array.isArray(task.assignedTo)
        ? task.assignedTo.map((a: any) => ({
            name: typeof a === 'string' ? 'Assignee' : a.name,
            role: typeof a === 'string' ? 'Team Member' : a.name,
            isActive: true
          }))
        : [{ name: 'Unassigned', role: 'Team Member', isActive: false }]
    };
    
    setSelectedTask(taskDetails);
    setIsModalOpen(true);
  };

  return (
    <>
      <GlassCard className="p-6 h-[500px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 shrink-0">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">Tasks</h3>
            <p className="text-sm text-gray-400">{todos.length} total</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{Math.round(totalProgress)}%</p>
            <p className="text-xs text-gray-400">Progress</p>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="mb-6 shrink-0">
          <ProgressBar progress={totalProgress} color="purple" />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto hide-scrollbar shrink-0">
          {(['ALL', 'pending', 'completed', 'paused'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                filter === tab
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab === 'ALL' ? 'All' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="flex-grow space-y-3 overflow-y-auto pr-2 custom-scrollbar">
          {isLoading ? (
            <div className="flex justify-center items-center h-full">
              <p className="text-gray-400">Loading tasks...</p>
            </div>
          ) : todos.length === 0 ? (
            <div className="text-center p-4 text-sm text-gray-400">No tasks.</div>
          ) : (
            todos.slice(0, 5).map((task) => (
              <div 
                key={task._id} 
                onClick={() => handleTaskClick(task)}
                className="p-4 flex-shrink-0 min-h-[120px] rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors mb-1 truncate max-w-[200px]">
                      {task.title}
                    </h4>
                    <p className="text-xs text-gray-400">{task.category}</p>
                  </div>
                  <StatusBadge status={task.status} />
                </div>
                
                <ProgressBar progress={task.progress} className="mb-4" />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className={`p-1.5 rounded-lg ${
                      task.status === 'completed' ? 'bg-green-500/20 text-green-400' : 
                      task.status === 'paused' ? 'bg-gray-500/20 text-gray-400' :
                      'bg-amber-500/20 text-amber-400'
                    }`}>
                      {statusIcons[task.status]}
                    </div>
                    <span className="text-xs text-gray-400">
                      {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                    </span>
                  </div>
                  <AvatarGroup 
                    users={Array.isArray(task.assignedTo) 
                      ? task.assignedTo.map((a: any) => ({ 
                          name: typeof a === 'string' ? 'Assigned' : a.name 
                        }))
                      : [{ name: 'Unassigned' }]
                    } 
                    max={3} 
                    size="sm" 
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </GlassCard>
      <TaskDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        task={selectedTask}
      />
    </>
  );
};
