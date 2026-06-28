import React from 'react';
import { GlassCard } from './GlassCard';
import { useGetDashboardSummaryQuery } from '../../store/api/apiSlice';
import { Loader2, TrendingUp } from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

export const PerformanceChartCard: React.FC = () => {
  const { data, isLoading, isError } = useGetDashboardSummaryQuery();

  if (isLoading) {
    return (
      <GlassCard className="p-6 flex items-center justify-center h-[400px]">
        <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
      </GlassCard>
    );
  }

  if (isError || !data) {
    return (
      <GlassCard className="p-6 flex items-center justify-center h-[400px]">
        <p className="text-gray-400">Failed to load performance data.</p>
      </GlassCard>
    );
  }

  // Calculate efficiency (example metric based on completed/total)
  const avgEfficiency = Math.round(
    (data.completedTasks / (data.completedTasks + data.pendingTasks || 1)) * 100
  );

  return (
    <GlassCard className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Performance</h3>
          <p className="text-sm text-gray-400">Weekly productivity metrics</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 text-green-400 rounded-full border border-green-500/30">
          <TrendingUp className="w-4 h-4" />
          <span className="text-xs font-medium">+{avgEfficiency}%</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3 bg-white/5 rounded-xl border border-white/10">
          <p className="text-2xl font-bold text-white">{data.completedTasks}</p>
          <p className="text-xs text-gray-400">Completed</p>
        </div>
        <div className="p-3 bg-white/5 rounded-xl border border-white/10">
          <p className="text-2xl font-bold text-white">{data.pendingTasks}</p>
          <p className="text-xs text-gray-400">Pending</p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.weeklyPerformance}>
            <defs>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="day"
              stroke="rgba(255,255,255,0.3)"
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
            />
            <YAxis
              stroke="rgba(255,255,255,0.3)"
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)'
              }}
              labelStyle={{ color: 'white', fontWeight: 600 }}
              itemStyle={{ color: 'rgba(255,255,255,0.8)' }}
            />
            <Area
              type="monotone"
              dataKey="completed"
              stroke="#8b5cf6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorCompleted)"
            />
            <Area
              type="monotone"
              dataKey="pending"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorPending)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-500" />
          <span className="text-xs text-gray-400">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-xs text-gray-400">Pending</span>
        </div>
      </div>
    </GlassCard>
  );
};
