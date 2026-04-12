import React, { useState } from 'react';
import { Search, Bell, Settings, ChevronDown } from 'lucide-react';
import { Avatar } from './Avatar';
import { cn } from '../../lib/utils';
import { showInfoToast } from '../ui/toast';
import { useNavigate } from 'react-router-dom';

export const DashboardNavbar: React.FC = () => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      showInfoToast(`Searching for: ${searchQuery}`);
    }
  };

  const handleNotifications = () => {
    showInfoToast('Opening notifications...');
  };

  const handleSettings = () => {
    showInfoToast('Opening settings...');
  };

  const handleUserMenu = () => {
    showInfoToast('Opening user menu...');
    navigate('/profile');
  };

  return (
    <nav className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">Z</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">ZenTask AI</span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <form onSubmit={handleSearch}>
              <div
                className={cn(
                  'relative transition-all duration-300',
                  searchFocused ? 'scale-105' : 'scale-100'
                )}
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tasks, projects, or team members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all duration-300"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>
            </form>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button 
              onClick={handleNotifications}
              className="relative p-2 rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              <Bell className="w-5 h-5 text-gray-300" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Settings */}
            <button 
              onClick={handleSettings}
              className="p-2 rounded-xl hover:bg-white/10 transition-all duration-300 hidden sm:block"
            >
              <Settings className="w-5 h-5 text-gray-300" />
            </button>

            {/* User Menu */}
            <button 
              onClick={handleUserMenu}
              className="flex items-center gap-2 pl-3 border-l border-white/10 hover:bg-white/5 rounded-lg transition-all duration-300 pr-2"
            >
              <Avatar name="John Doe" size="md" isActive={true} />
              <div className="hidden lg:block">
                <p className="text-sm font-medium text-white">John Doe</p>
                <p className="text-xs text-gray-400">Admin</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 hidden lg:block" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};