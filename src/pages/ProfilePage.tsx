import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import Header from '../components/Header';
import { User } from '../types';

const ProfilePage: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-900 pb-20">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 p-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Profile Settings</h1>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 pb-8 border-b border-slate-200 dark:border-slate-700/50">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-200 dark:shadow-none">
                {user && user.name ? 
                  user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 
                  'U'
                }
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name || 'User'}</h2>
                <p className="text-slate-500 dark:text-slate-400">{user?.email || 'user@example.com'}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue={user?.name || ''}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  disabled
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  defaultValue={user?.email || ''}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  disabled
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Role</label>
                <input
                  type="text"
                  defaultValue="User"
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Account Created</label>
                <input
                  type="text"
                  defaultValue={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  disabled
                />
              </div>
            </div>
            
            <div className="pt-4 flex justify-end">
              <button className="px-6 py-2.5 bg-indigo-600 font-medium text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none">
                Update Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;