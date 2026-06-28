import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { StatusBadge } from './StatusBadge';
import { Avatar } from './Avatar';
import { Filter, Loader2 } from 'lucide-react';
import { TaskDetailsModal } from './TaskDetailsModal';
import { useGetTodosQuery } from '../../store/api/apiSlice';

type FilterType = 'ALL' | 'new' | 'challenged';

export const RecentTasksTable: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: todos = [], isLoading, isError } = useGetTodosQuery({ 
    status: activeFilter === 'ALL' ? undefined : activeFilter 
  });

  const filteredTasks = todos.slice(0, 5);

  const handleRowClick = (task: any) => {
    // Transform task data to match modal interface
    const taskDetails = {
      id: task.id,
      title: task.title,
      description: task.description || '',
      status: task.completed ? 'completed' : 'pending',
      progress: task.completed ? 100 : 0,
      project: task.category,
      dueDate: new Date(task.dueDate || task.createdAt).toLocaleDateString(),
      createdDate: new Date(task.createdAt).toLocaleDateString(),
      priority: task.priority?.toLowerCase() || 'medium',
      assignees: [{ name: 'Assignee', role: 'Team Member', isActive: true }]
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
            <h3 className="text-lg font-semibold text-white mb-1">Recent Tasks</h3>
            <p className="text-sm text-gray-400">Latest activity across projects</p>
          </div>
          <Filter className="w-5 h-5 text-gray-400" />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {([
            { key: 'ALL', label: 'All' },
            { key: 'new', label: 'New' },
            { key: 'challenged', label: 'Most Challenged' }
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeFilter === tab.key
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto relative min-h-[200px]">
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
            </div>
          ) : isError ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-sm text-gray-400">Failed to load tasks.</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-sm text-gray-400">No tasks found.</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wide text-gray-400 font-medium">
                    Project
                  </th>
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wide text-gray-400 font-medium">
                    Assignee
                  </th>
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wide text-gray-400 font-medium hidden sm:table-cell">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wide text-gray-400 font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => (
                  <tr
                    key={task.id}
                    onClick={() => handleRowClick(task)}
                    className="border-b border-white/5 hover:bg-white/5 transition-all duration-300 cursor-pointer group"
                  >
                    <td className="py-3 px-4">
                      <div>
                        <p className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors truncate max-w-[200px]">
                          {task.title}
                        </p>
                        <p className="text-xs text-gray-400">{task.category}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Avatar name="System" size="sm" />
                        <span className="text-sm text-gray-300">System</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell">
                      <span className="text-sm text-gray-400">
                        {new Date(task.dueDate || task.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={task.completed ? 'completed' : 'pending'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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