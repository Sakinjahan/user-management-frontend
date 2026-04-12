import React from 'react';
import { Modal } from '../common/Modal';
import { Calendar, Clock, Users, MapPin, Video, Bell } from 'lucide-react';
import { Avatar, AvatarGroup } from './Avatar';
import { GradientButton } from './GradientButton';
import { showSuccessToast } from '../ui/toast';

interface TeamMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeamMeetingModal: React.FC<TeamMeetingModalProps> = ({
  isOpen,
  onClose
}) => {
  const meetingData = {
    title: 'Weekly Team Sync',
    description: 'Regular weekly meeting to discuss project progress, blockers, and upcoming tasks. All team members are expected to attend.',
    date: 'April 14, 2026',
    time: '10:00 AM - 11:00 AM',
    duration: '1 hour',
    location: 'Conference Room A / Zoom',
    meetingLink: 'https://zoom.us/j/123456789',
    organizer: {
      name: 'Sarah Johnson',
      role: 'Project Manager',
      isActive: true
    },
    participants: [
      { name: 'Sarah Johnson', role: 'Project Manager', isActive: true },
      { name: 'Mike Chen', role: 'Lead Developer', isActive: true },
      { name: 'Emily Davis', role: 'UI/UX Designer', isActive: false },
      { name: 'Alex Kumar', role: 'Backend Developer', isActive: true }
    ],
    agenda: [
      'Project status updates',
      'Sprint review and retrospective',
      'Upcoming milestones discussion',
      'Blockers and challenges',
      'Q&A session'
    ]
  };

  const handleJoinMeeting = () => {
    showSuccessToast('Opening meeting link...');
    window.open(meetingData.meetingLink, '_blank');
  };

  const handleSetReminder = () => {
    showSuccessToast('Reminder set successfully!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Meeting Details" size="lg">
      <div className="space-y-6">
        {/* Meeting Title & Description */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">{meetingData.title}</h3>
          <p className="text-gray-400 text-sm">{meetingData.description}</p>
        </div>

        {/* Meeting Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3 text-gray-300">
              <Calendar className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs text-gray-400">Date</p>
                <p className="text-sm font-medium text-white">{meetingData.date}</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3 text-gray-300">
              <Clock className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-xs text-gray-400">Time</p>
                <p className="text-sm font-medium text-white">{meetingData.time}</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3 text-gray-300">
              <MapPin className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-xs text-gray-400">Location</p>
                <p className="text-sm font-medium text-white">{meetingData.location}</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3 text-gray-300">
              <Users className="w-5 h-5 text-orange-400" />
              <div>
                <p className="text-xs text-gray-400">Participants</p>
                <p className="text-sm font-medium text-white">{meetingData.participants.length} members</p>
              </div>
            </div>
          </div>
        </div>

        {/* Organizer */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">Organized By</p>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
            <Avatar name={meetingData.organizer.name} size="md" isActive={meetingData.organizer.isActive} />
            <div>
              <p className="text-sm font-medium text-white">{meetingData.organizer.name}</p>
              <p className="text-xs text-gray-400">{meetingData.organizer.role}</p>
            </div>
          </div>
        </div>

        {/* Participants */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">Participants ({meetingData.participants.length})</p>
          <div className="space-y-2">
            {meetingData.participants.map((participant, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <Avatar name={participant.name} size="sm" isActive={participant.isActive} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{participant.name}</p>
                  <p className="text-xs text-gray-400">{participant.role}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    participant.isActive
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                  }`}
                >
                  {participant.isActive ? 'Active' : 'Away'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Agenda */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">Agenda</p>
          <div className="space-y-2">
            {meetingData.agenda.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 text-xs font-medium border border-purple-500/30">
                  {index + 1}
                </span>
                <p className="text-sm text-gray-300 flex-1">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-white/10">
          <GradientButton
            variant="primary"
            size="lg"
            className="flex-1"
            onClick={handleJoinMeeting}
          >
            <span className="flex items-center justify-center gap-2">
              <Video className="w-4 h-4" />
              Join Meeting
            </span>
          </GradientButton>
          <GradientButton
            variant="secondary"
            size="lg"
            onClick={handleSetReminder}
          >
            <span className="flex items-center justify-center gap-2">
              <Bell className="w-4 h-4" />
              Set Reminder
            </span>
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
};
