import React, { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { AvatarGroup } from './Avatar';
import { mockTeamMembers } from '../../data/mockData';
import { TeamMeetingModal } from './TeamMeetingModal';

export const TeamMeetingCard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const meetingParticipants = mockTeamMembers.slice(0, 4);

  const handleCardClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <GlassCard className="p-6 cursor-pointer hover:bg-white/10 transition-all duration-300" onClick={handleCardClick}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Team Meeting</h3>
              <p className="text-sm text-gray-400">Weekly sync with the team</p>
            </div>
            <div className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium border border-blue-500/30">
              Upcoming
            </div>
          </div>

          {/* Meeting Details */}
          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>April 14, 2026</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>10:00 AM - 11:00 AM (1h)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Users className="w-4 h-4 text-gray-400" />
              <span>{meetingParticipants.length} participants</span>
            </div>
          </div>

          {/* Participants */}
          <div className="mt-auto">
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">Participants</p>
            <AvatarGroup users={meetingParticipants.map(m => ({ name: m.name, isActive: m.isActive }))} />
          </div>
        </div>
      </GlassCard>

      <TeamMeetingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
