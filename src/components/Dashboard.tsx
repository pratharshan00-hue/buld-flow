import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { Building2, CheckSquare, Users, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { projects, tasks, team, budgetData } from '../data/mockData';
import { cn } from '../lib/utils';

export function Dashboard() {
  const activeProjects = projects.filter(p => p.status === 'In Progress').length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
  const teamMembers = team.length;
  const delayedProjects = projects.filter(p => p.status === 'Delayed').length;

  const stats = [
    { label: 'Active Projects', value: activeProjects, icon: Building2, color: 'text-indigo-600', bg: 'bg-indigo-100', trend: '+2', trendUp: true },
    { label: 'Pending Tasks', value: pendingTasks, icon: CheckSquare, color: 'text-emerald-600', bg: 'bg-emerald-100', trend: '-5', trendUp: false },
    { label: 'Team Members', value: teamMembers, icon: Users, color: 'text-amber-600', bg: 'bg-amber-100', trend: '+1', trendUp: true },
    { label: 'Delayed Projects', value: delayedProjects, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-100', trend: '0', trendUp: null },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-zinc-500 mt-1">Welcome back, Sarah. Here's what's happening today.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
              <div className="flex justify-between items-start">
                <div className={cn("p-3 rounded-xl", stat.bg)}>
                  <Icon className={cn("w-6 h-6", stat.color)} />
                </div>
                {stat.trendUp !== null && (
                  <div className={cn(
                    "flex items-center text-xs font-medium px-2 py-1 rounded-full",
                    stat.trendUp ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50"
                  )}>
                    {stat.trendUp ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                    {stat.trend}
                  </div>
                )}
              </div>
              <div className="mt-4">
                <h3 className="text-3xl font-semibold text-zinc-900">{stat.value}</h3>
                <p className="text-sm text-zinc-500 mt-1 font-medium">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-zinc-900">Budget Overview</h2>
            <select className="bg-zinc-50 border border-zinc-200 text-sm rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20 text-zinc-700">
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip 
                  cursor={{ fill: '#f4f4f5' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, undefined]}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                <Bar dataKey="planned" name="Planned Budget" fill="#e4e4e7" radius={[4, 4, 0, 0]} barSize={32} />
                <Bar dataKey="actual" name="Actual Spend" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-zinc-900">Recent Tasks</h2>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All</button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {tasks.slice(0, 5).map(task => (
              <div key={task.id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100">
                <div className={cn(
                  "w-2 h-2 rounded-full mt-2 shrink-0",
                  task.priority === 'Critical' ? 'bg-rose-500' : 
                  task.priority === 'High' ? 'bg-amber-500' : 'bg-emerald-500'
                )} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 truncate">{task.title}</p>
                  <p className="text-xs text-zinc-500 mt-0.5 truncate">Due {new Date(task.dueDate).toLocaleDateString()}</p>
                </div>
                <div className={cn(
                  "text-xs font-medium px-2 py-1 rounded-md whitespace-nowrap",
                  task.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                  task.status === 'In Progress' ? 'bg-indigo-50 text-indigo-700' :
                  task.status === 'Delayed' ? 'bg-rose-50 text-rose-700' :
                  'bg-zinc-100 text-zinc-700'
                )}>
                  {task.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
