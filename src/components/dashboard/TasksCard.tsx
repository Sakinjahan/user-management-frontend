import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';
import { AvatarGroup } from './Avatar';
import { mockTasks } from '../../data/mockData';
import { CheckCircle, Clock, PauseCircle, AlertCircle } from 'lucide-react';
import { TaskDetailsModal } from './TaskDetailsModal';

export const TasksCard: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'active' | 'pending' | 'completed'>('all');
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTasks = filter === 'all' 
    ? mockTasks 
    : mockTasks.filter(task => task.status === filter);

  const totalProgress = mockTasks.reduce((acc, task) => acc + task.progress, 0) / mockTasks.length;

  const statusIcons = {
    active: <CheckCircle className="w-4 h-4" />,
    pending: <Clock className="w-4 h-4" />,
    completed: <CheckCircle className="w-4 h-4" />,
    paused: <PauseCircle className="w-4 h-4" />
  };

  const handleTaskClick = (task: any) => {
    // Transform task data to match modal interface
    const taskDetails = {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      progress: task.progress,
      project: task.project,
      dueDate: task.dueDate,
      createdDate: 'April 10, 2026',
      priority: task.priority || 'medium',
      assignees: task.assignees.map((a: any) => ({
        name: a.name,
        role: a.role || 'Team Member',
        isActive: a.isActive !== undefined ? a.isActive : true
      }))
    };
    
    setSelectedTask(taskDetails);
    setIsModalOpen(true);
  };

  return (
    <>
      <GlassCard className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">Tasks</h3>
            <p className="text-sm text-gray-400">{mockTasks.length} total tasks</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{Math.round(totalProgress)}%</p>
            <p className="text-xs text-gray-400">Overall Progress</p>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="mb-6">
          <ProgressBar progress={totalProgress} color="purple" />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto hide-scrollbar">
          {(['all', 'active', 'pending', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                filter === tab
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => handleTaskClick(task)}
              className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-white mb-1 group-hover:text-purple-400 transition-colors">
                    {task.title}
                  </h4>
                  <p className="text-xs text-gray-400 line-clamp-1">{task.description}</p>
                </div>
                <StatusBadge status={task.status} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-1">
                  <ProgressBar progress={task.progress} color={
                    task.status === 'completed' ? 'green' : 
                    task.status === 'active' ? 'blue' : 
                    task.status === 'pending' ? 'yellow' : 'purple'
                  } />
                  <span className="text-xs text-gray-400 whitespace-nowrap">{task.progress}%</span>
                </div>
                <AvatarGroup 
                  users={task.assignees} 
                  size="sm" 
                  max={2}
                  className="ml-3"
                />
              </div>
            </div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-sm text-gray-400">No tasks found for this filter</p>
          </div>
        )}
      </GlassCard>

      <TaskDetailsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        task={selectedTask}
      />
    </>
  );
};
