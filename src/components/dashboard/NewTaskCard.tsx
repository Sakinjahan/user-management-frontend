import React, { useState } from 'react';
import { Plus, ArrowRight } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { GradientButton } from './GradientButton';
import { useNavigate } from 'react-router-dom';
import { showInfoToast } from '../ui/toast';

export const NewTaskCard: React.FC = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    showInfoToast('Redirecting to task creation...');
    navigate('/old-dashboard');
  };

  return (
    <GlassCard className="p-6">
      <div className="flex flex-col h-full">
        {/* Illustration Placeholder */}
        <div className="flex-1 flex items-center justify-center mb-4">
          <div className="w-32 h-32 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-white/10">
            <Plus className="w-16 h-16 text-purple-400" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-white mb-2">Create New Task</h3>
          <p className="text-sm text-gray-400 mb-4">
            Add a new task to your workspace and assign it to your team
          </p>
          <GradientButton size="md" className="w-full group" onClick={handleGetStarted}>
            <span className="flex items-center justify-center gap-2">
              Get Started
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </GradientButton>
        </div>
      </div>
    </GlassCard>
  );
};
