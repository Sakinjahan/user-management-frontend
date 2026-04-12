import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { 
  Calendar, 
  Clock, 
  User, 
  Edit, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  MessageSquare,
  Paperclip,
  History,
  Send
} from 'lucide-react';
import { Avatar } from './Avatar';
import { StatusBadge } from './StatusBadge';
import { ProgressBar } from './ProgressBar';
import { GradientButton } from './GradientButton';
import { showSuccessToast, showInfoToast, showErrorToast } from '../ui/toast';

interface TaskActivity {
  id: string;
  action: string;
  performedBy: {
    name: string;
    role: string;
  };
  timestamp: string;
  description: string;
}

interface TaskDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: {
    id: string;
    title: string;
    description: string;
    status: 'active' | 'pending' | 'completed' | 'paused';
    progress: number;
    project: string;
    dueDate: string;
    createdDate: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    assignees: Array<{ name: string; role: string; isActive: boolean }>;
  } | null;
}

export const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({
  isOpen,
  onClose,
  task
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDescription, setEditedDescription] = useState('');
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [comment, setComment] = useState('');
  const [localTask, setLocalTask] = useState(task);
  const [activities, setActivities] = useState<TaskActivity[]>([]);

  // Initialize local state when task changes
  React.useEffect(() => {
    if (task) {
      setLocalTask(task);
      setEditedTitle(task.title);
      setEditedDescription(task.description);
      
      // Initialize activities
      setActivities([
        {
          id: '1',
          action: 'Task Created',
          performedBy: { name: 'Sarah Johnson', role: 'Project Manager' },
          timestamp: '2026-04-10 09:30 AM',
          description: 'Task was created and assigned to the team'
        },
        {
          id: '2',
          action: 'Status Updated',
          performedBy: { name: 'Mike Chen', role: 'Lead Developer' },
          timestamp: '2026-04-11 02:15 PM',
          description: 'Changed status from "Pending" to "Active"'
        },
        {
          id: '3',
          action: 'Progress Updated',
          performedBy: { name: 'Mike Chen', role: 'Lead Developer' },
          timestamp: '2026-04-12 11:45 AM',
          description: `Updated progress from 30% to ${task.progress}%`
        },
        {
          id: '4',
          action: 'Comment Added',
          performedBy: { name: 'Emily Davis', role: 'UI/UX Designer' },
          timestamp: '2026-04-12 03:20 PM',
          description: 'Added design feedback and suggestions'
        },
        {
          id: '5',
          action: 'File Attached',
          performedBy: { name: 'Alex Kumar', role: 'Backend Developer' },
          timestamp: '2026-04-13 10:00 AM',
          description: 'Attached technical documentation (2 files)'
        }
      ]);
    }
  }, [task]);

  if (!localTask) return null;

  const priorityColors = {
    low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    urgent: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  const getActionIcon = (action: string) => {
    if (action.includes('Created')) return <CheckCircle className="w-4 h-4 text-green-400" />;
    if (action.includes('Updated')) return <Edit className="w-4 h-4 text-blue-400" />;
    if (action.includes('Comment')) return <MessageSquare className="w-4 h-4 text-purple-400" />;
    if (action.includes('File')) return <Paperclip className="w-4 h-4 text-orange-400" />;
    if (action.includes('Completed')) return <CheckCircle className="w-4 h-4 text-green-400" />;
    return <History className="w-4 h-4 text-gray-400" />;
  };

  const getCurrentTimestamp = () => {
    const now = new Date();
    return now.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSaveEdit = () => {
    if (!editedTitle.trim()) {
      showErrorToast('Task title cannot be empty!');
      return;
    }

    // Update local task
    setLocalTask({
      ...localTask,
      title: editedTitle,
      description: editedDescription
    });

    // Add activity
    const newActivity: TaskActivity = {
      id: Date.now().toString(),
      action: 'Task Updated',
      performedBy: { name: 'John Doe', role: 'Admin' },
      timestamp: getCurrentTimestamp(),
      description: `Updated task title and description`
    };
    setActivities([newActivity, ...activities]);

    setIsEditing(false);
    showSuccessToast('Task updated successfully!');
  };

  const handleCancelEdit = () => {
    setEditedTitle(localTask.title);
    setEditedDescription(localTask.description);
    setIsEditing(false);
  };

  const handleMarkComplete = () => {
    if (localTask.status === 'completed') {
      showInfoToast('Task is already completed!');
      return;
    }

    // Update local task
    setLocalTask({
      ...localTask,
      status: 'completed',
      progress: 100
    });

    // Add activity
    const newActivity: TaskActivity = {
      id: Date.now().toString(),
      action: 'Task Completed',
      performedBy: { name: 'John Doe', role: 'Admin' },
      timestamp: getCurrentTimestamp(),
      description: 'Marked task as completed'
    };
    setActivities([newActivity, ...activities]);

    showSuccessToast('Task marked as completed! 🎉');
  };

  const handleAddComment = () => {
    if (!comment.trim()) {
      showErrorToast('Comment cannot be empty!');
      return;
    }

    // Add activity
    const newActivity: TaskActivity = {
      id: Date.now().toString(),
      action: 'Comment Added',
      performedBy: { name: 'John Doe', role: 'Admin' },
      timestamp: getCurrentTimestamp(),
      description: comment
    };
    setActivities([newActivity, ...activities]);

    setComment('');
    setShowCommentBox(false);
    showSuccessToast('Comment added successfully!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Task Details" size="xl">
      <div className="space-y-6">
        {/* Task Header */}
        <div>
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="w-full text-2xl font-bold text-white bg-white/5 border border-white/10 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500/50"
                    placeholder="Task title"
                  />
                  <textarea
                    value={editedDescription}
                    onChange={(e) => setEditedDescription(e.target.value)}
                    className="w-full text-sm text-gray-400 bg-white/5 border border-white/10 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500/50 min-h-[80px]"
                    placeholder="Task description"
                  />
                  <div className="flex gap-2">
                    <GradientButton variant="primary" size="sm" onClick={handleSaveEdit}>
                      Save Changes
                    </GradientButton>
                    <GradientButton variant="ghost" size="sm" onClick={handleCancelEdit}>
                      Cancel
                    </GradientButton>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-2">{localTask.title}</h3>
                  <p className="text-gray-400 text-sm">{localTask.description}</p>
                </>
              )}
            </div>
            {!isEditing && <StatusBadge status={localTask.status} />}
          </div>
          
          {/* Priority & Project */}
          {!isEditing && (
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${priorityColors[localTask.priority]}`}>
                {localTask.priority.toUpperCase()} Priority
              </span>
              <span className="text-sm text-gray-400">
                Project: <span className="text-white font-medium">{localTask.project}</span>
              </span>
            </div>
          )}
        </div>

        {/* Progress Section */}
        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-medium text-white">Progress</span>
            </div>
            <span className="text-2xl font-bold text-white">{localTask.progress}%</span>
          </div>
          <ProgressBar 
            progress={localTask.progress} 
            color={
              localTask.status === 'completed' ? 'green' : 
              localTask.status === 'active' ? 'blue' : 
              localTask.status === 'pending' ? 'yellow' : 'purple'
            } 
          />
        </div>

        {/* Task Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-xs text-gray-400">Due Date</p>
                <p className="text-sm font-medium text-white">{localTask.dueDate}</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-xs text-gray-400">Created</p>
                <p className="text-sm font-medium text-white">{localTask.createdDate}</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs text-gray-400">Assignees</p>
                <p className="text-sm font-medium text-white">{localTask.assignees.length} members</p>
              </div>
            </div>
          </div>
        </div>

        {/* Assignees Section */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">Assigned To</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {localTask.assignees.map((assignee, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <Avatar name={assignee.name} size="md" isActive={assignee.isActive} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{assignee.name}</p>
                  <p className="text-xs text-gray-400">{assignee.role}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    assignee.isActive
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-gray-500/20 text-gray-400'
                  }`}
                >
                  {assignee.isActive ? 'Active' : 'Away'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Timeline */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-gray-400" />
            <p className="text-sm font-semibold text-white uppercase tracking-wide">Activity Timeline</p>
            <span className="text-xs text-gray-400">({activities.length} activities)</span>
          </div>
          
          <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className="relative pl-8 pb-4 border-l-2 border-white/10 last:border-l-0 last:pb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-gray-900 border-2 border-purple-500 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                </div>

                <div className="bg-white/5 rounded-xl border border-white/10 p-4 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getActionIcon(activity.action)}
                      <span className="text-sm font-semibold text-white">{activity.action}</span>
                    </div>
                    <span className="text-xs text-gray-400">{activity.timestamp}</span>
                  </div>
                  
                  <p className="text-sm text-gray-400 mb-3">{activity.description}</p>
                  
                  <div className="flex items-center gap-2">
                    <Avatar name={activity.performedBy.name} size="sm" />
                    <div>
                      <p className="text-xs font-medium text-white">{activity.performedBy.name}</p>
                      <p className="text-xs text-gray-400">{activity.performedBy.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comment Section */}
        {showCommentBox && (
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-sm font-medium text-white mb-3">Add Comment</p>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your comment here..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 min-h-[100px] mb-3"
            />
            <div className="flex gap-2">
              <GradientButton
                variant="primary"
                size="sm"
                onClick={handleAddComment}
              >
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Post Comment
                </span>
              </GradientButton>
              <GradientButton
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowCommentBox(false);
                  setComment('');
                }}
              >
                Cancel
              </GradientButton>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {!isEditing && (
          <div className="flex gap-3 pt-4 border-t border-white/10">
            <GradientButton
              variant="primary"
              size="lg"
              className="flex-1"
              onClick={() => setIsEditing(true)}
            >
              <span className="flex items-center justify-center gap-2">
                <Edit className="w-4 h-4" />
                Edit Task
              </span>
            </GradientButton>
            
            {localTask.status !== 'completed' && (
              <GradientButton
                variant="secondary"
                size="lg"
                onClick={handleMarkComplete}
              >
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Mark Complete
                </span>
              </GradientButton>
            )}
            
            <GradientButton
              variant="ghost"
              size="lg"
              onClick={() => setShowCommentBox(!showCommentBox)}
            >
              <span className="flex items-center justify-center gap-2">
                <MessageSquare className="w-4 h-4" />
                {showCommentBox ? 'Hide' : 'Comment'}
              </span>
            </GradientButton>
          </div>
        )}
      </div>
    </Modal>
  );
};
