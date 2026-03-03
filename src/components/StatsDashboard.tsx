
import React, { useMemo } from 'react';
import { Todo, TodoStats, Category, Priority } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { Target, CheckCircle, Clock, PieChart as PieChartIcon } from 'lucide-react';

interface StatsDashboardProps {
  todos: Todo[];
}

const StatsDashboard: React.FC<StatsDashboardProps> = ({ todos }) => {
  const stats = useMemo(() => {
    const initialStats: TodoStats = {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length,
      byCategory: Object.values(Category).reduce((acc, cat) => ({ ...acc, [cat]: 0 }), {} as Record<Category, number>),
      byPriority: Object.values(Priority).reduce((acc, pri) => ({ ...acc, [pri]: 0 }), {} as Record<Priority, number>),
    };

    todos.forEach(todo => {
      initialStats.byCategory[todo.category]++;
      initialStats.byPriority[todo.priority]++;
    });

    return initialStats;
  }, [todos]);

  const chartData = Object.entries(stats.byCategory).map(([name, value]) => ({
    name,
    value
  }));

  const pieData = [
    { name: 'Completed', value: stats.completed, color: '#10b981' },
    { name: 'Pending', value: stats.pending, color: '#6366f1' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-indigo-600 mb-2">
            <Target className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Total</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
        </div>
        <div className="glass-card p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <CheckCircle className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Done</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{stats.completed}</p>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center gap-2">
          <PieChartIcon className="w-4 h-4" />
          CATEGORY DISTRIBUTION
        </h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#94a3b8'}}
                interval={0}
              />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#818cf8'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl shadow-sm flex items-center gap-8">
        <div className="h-[100px] w-[100px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={30}
                outerRadius={45}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">PROGRESS</h3>
          <p className="text-2xl font-bold text-slate-900">
            {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
          </p>
          <p className="text-xs text-slate-500">Tasks completed</p>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
