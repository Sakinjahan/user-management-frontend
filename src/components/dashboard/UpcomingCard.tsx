import React, { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { AvatarGroup } from './Avatar';
import { mockUpcomingTasks } from '../../data/mockData';
import { TaskDetailsModal } from './TaskDetailsModal';

const tagColors: Record<string, string> = {
  Meeting: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Planning: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Design: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  Review: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Client: 'bg-green-500/20 text-green-400 border-green-500/30',
  Presentation: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
};

export const UpcomingCard: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTaskClick = (task: any) => {
    // Transform task data to match modal interface
    const taskDetails = {
      id: task.id,
      title: task.title,
      description: `Scheduled ${task.tags.join(', ')} task`,
      status: 'pending' as const,
      progress: 0,
      project: task.tags[0] || 'General',
      dueDate: `${task.date} at ${task.time}`,
      createdDate: 'April 10, 2026',
      priority: 'medium' as const,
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
            <h3 className="text-lg font-semibold text-white mb-1">Upcoming</h3>
            <p className="text-sm text-gray-400">{mockUpcomingTasks.length} scheduled tasks</p>
          </div>
          <Calendar className="w-5 h-5 text-gray-400" />
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {mockUpcomingTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => handleTaskClick(task)}
              className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
            >
              {/* Task Title */}
              <h4 className="text-sm font-medium text-white mb-3 group-hover:text-purple-400 transition-colors">
                {task.title}
              </h4>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                {task.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-1 rounded-lg text-xs font-medium border ${
                      tagColors[tag] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Team Members */}
              <div className="mb-3">
                <AvatarGroup users={task.assignees} size="sm" max={3} />
              </div>

              {/* Date & Time */}
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{task.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{task.time}</span>
                </div>
              </div>
            </div>
          ))}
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
