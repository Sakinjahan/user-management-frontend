import React from 'react';
import { DashboardNavbar } from '../components/dashboard/DashboardNavbar';
import { NewTaskCard } from '../components/dashboard/NewTaskCard';
import { TeamMeetingCard } from '../components/dashboard/TeamMeetingCard';
import { TasksCard } from '../components/dashboard/TasksCard';
import { RecentTasksTable } from '../components/dashboard/RecentTasksTable';
import { UpcomingCard } from '../components/dashboard/UpcomingCard';
import { ChatDetailsCard } from '../components/dashboard/ChatDetailsCard';
import { PerformanceChartCard } from '../components/dashboard/PerformanceChartCard';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-gray-950 to-blue-900/20 pointer-events-none" />
      
      {/* Navbar */}
      <DashboardNavbar />

      {/* Main Content */}
      <main className="relative z-10 max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's what's happening with your projects.</p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Section - 3 columns */}
          <div className="lg:col-span-3 space-y-6">
            <NewTaskCard />
            <TeamMeetingCard />
          </div>

          {/* Center Section - 6 columns */}
          <div className="lg:col-span-6 space-y-6">
            <TasksCard />
            <RecentTasksTable />
          </div>

          {/* Right Section - 3 columns */}
          <div className="lg:col-span-3 space-y-6">
            <UpcomingCard />
            <ChatDetailsCard />
            <PerformanceChartCard />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
