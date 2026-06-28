import React from 'react';
import { MessageCircle } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Avatar } from './Avatar';
import { showInfoToast } from '../ui/toast';

// Mock team members for chat
const mockChatMembers = [
  { id: '1', name: 'Alice Johnson', role: 'Product Manager', isActive: true },
  { id: '2', name: 'Bob Smith', role: 'Developer', isActive: true },
  { id: '3', name: 'Carol White', role: 'Designer', isActive: false },
  { id: '4', name: 'David Brown', role: 'QA Engineer', isActive: true },
  { id: '5', name: 'Emma Davis', role: 'Marketing Lead', isActive: true },
];

export const ChatDetailsCard: React.FC = () => {
  const users = mockChatMembers;

  const handleMemberClick = (memberName: string) => {
    showInfoToast(`Opening chat with ${memberName}`);
  };

  return (
    <GlassCard className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Chat Details</h3>
          <p className="text-sm text-gray-400">{users.length} members</p>
        </div>
        <MessageCircle className="w-5 h-5 text-gray-400" />
      </div>

      {/* User List */}
      <div className="space-y-3">
        {users.map((member) => (
          <div
            key={member.id}
            onClick={() => handleMemberClick(member.name)}
            className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <Avatar name={member.name} size="md" isActive={member.isActive} />
              <div>
                <p className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors">
                  {member.name}
                </p>
                <p className="text-xs text-gray-400">{member.role}</p>
              </div>
            </div>
            <div className="text-right">
             <p className="text-xs text-gray-400">{member.isActive ? 'Active' : 'Away'}</p>
              <span
                className={`inline-block w-2 h-2 rounded-full mt-1 ${member.isActive ? 'bg-green-400' : 'bg-gray-500'}`}
              />
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
