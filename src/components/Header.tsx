
import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Sun, Moon, LayoutDashboard, LogOut, Settings } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import useTheme from '../hooks/useTheme';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { User } from '../types';
import { logout } from '../store/slices/authSlice';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Get initials from user name for avatar
  const getUserInitials = (name: string) => {
    if (!name) return 'U';
    const names = name.trim().split(' ');
    return names.length > 1 
      ? `${names[0].charAt(0)}${names[names.length - 1].charAt(0)}`
      : names[0].charAt(0);
  };
  
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };
  
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group transition-transform hover:scale-105 duration-300">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200 dark:shadow-none group-hover:bg-indigo-500 transition-colors">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">ZenTask <span className="text-indigo-600 dark:text-indigo-400">AI</span></h1>
          </div>
        </Link>
        
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            ) : (
              <Sun className="w-5 h-5 text-yellow-500" />
            )}
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button 
              className="flex items-center gap-3 p-1.5 pl-3 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <div className="hidden sm:block text-right pr-2">
                <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{user?.name || 'User'}</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-sm">
                {user ? getUserInitials(user.name) : 'U'}
              </div>
            </button>
            
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl dark:shadow-slate-900/50 py-2 z-50 border border-slate-100 dark:border-slate-700/50 transform origin-top-right transition-all">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700/50 sm:hidden">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{user?.name || 'User'}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{user?.email || 'user@example.com'}</div>
                </div>
                <Link 
                  to="/" 
                  className="block px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-3 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <Link 
                  to="/profile" 
                  className="block px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-3 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <Settings className="w-4 h-4" />
                  <span>Profile Settings</span>
                </Link>
                <div className="h-px bg-slate-100 dark:bg-slate-700/50 my-1"></div>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 flex items-center gap-3 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
            
            {/* Close dropdown when clicking outside */}
            {isDropdownOpen && (
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setIsDropdownOpen(false)}
              ></div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
