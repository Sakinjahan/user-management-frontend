import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { StatusBadge } from './StatusBadge';
import { Avatar } from './Avatar';
import { mockTasks } from '../../data/mockData';
import { Filter } from 'lucide-react';
import { TaskDetailsModal } from './TaskDetailsModal';

type FilterType = 'all' | 'new' | 'challenged';

export const RecentTasksTable: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getFilteredTasks = () => {
    switch (activeFilter) {
      case 'new':
        return mockTasks.filter(t => t.status === 'pending').slice(0, 3);
      case 'challenged':
        return mockTasks.filter(t => t.progress < 50).slice(0, 3);
      default:
        return mockTasks.slice(0, 5);
    }
  };

  const filteredTasks = getFilteredTasks();

  const handleRowClick = (task: any) => {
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
            <h3 className="text-lg font-semibold text-white mb-1">Recent Tasks</h3>
            <p className="text-sm text-gray-400">Latest activity across projects</p>
          </div>
          <Filter className="w-5 h-5 text-gray-400" />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {([
            { key: 'all', label: 'All' },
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
        <div className="overflow-x-auto">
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
                      <p className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors">
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-400">{task.project}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Avatar name={task.assignees[0]?.name || 'Unknown'} size="sm" />
                      <span className="text-sm text-gray-300">{task.assignees[0]?.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 hidden sm:table-cell">
                    <span className="text-sm text-gray-400">{task.dueDate}</span>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={task.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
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