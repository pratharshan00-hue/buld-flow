import React, { useState } from 'react';
import { Search, Plus, Filter, CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';
import { tasks, projects } from '../data/mockData';
import { cn } from '../lib/utils';

export function Tasks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.assignee.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || t.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getProjectName = (id: string) => projects.find(p => p.id === id)?.name || 'Unknown Project';

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">Tasks</h1>
          <p className="text-zinc-500 mt-1">Track and manage project tasks.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center bg-white border border-zinc-200 rounded-lg px-3 py-2 w-96 shadow-sm">
          <Search className="w-5 h-5 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent border-none outline-none ml-2 w-full text-sm text-zinc-700 placeholder:text-zinc-400"
          />
        </div>
        <div className="flex items-center gap-2">
          {['All', 'Pending', 'In Progress', 'Completed', 'Delayed'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm border",
                filterStatus === status 
                  ? "bg-zinc-900 text-white border-zinc-900" 
                  : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/50">
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Task Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Project</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Assignee</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Due Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {filteredTasks.map(task => (
              <tr key={task.id} className="hover:bg-zinc-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {task.status === 'Completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : task.status === 'Delayed' ? (
                      <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    ) : task.status === 'In Progress' ? (
                      <Clock className="w-5 h-5 text-indigo-500 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-300 shrink-0" />
                    )}
                    <span className={cn(
                      "font-medium text-sm",
                      task.status === 'Completed' ? "text-zinc-500 line-through" : "text-zinc-900"
                    )}>
                      {task.title}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600">
                  {getProjectName(task.projectId)}
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-semibold">
                      {task.assignee.split(' ').map(n => n[0]).join('')}
                    </div>
                    {task.assignee}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600">
                  {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-medium border",
                    task.priority === 'Critical' ? "bg-rose-50 text-rose-700 border-rose-200/50" :
                    task.priority === 'High' ? "bg-amber-50 text-amber-700 border-amber-200/50" :
                    "bg-emerald-50 text-emerald-700 border-emerald-200/50"
                  )}>
                    {task.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-medium border",
                    task.status === 'Completed' ? "bg-emerald-50 text-emerald-700 border-emerald-200/50" :
                    task.status === 'In Progress' ? "bg-indigo-50 text-indigo-700 border-indigo-200/50" :
                    task.status === 'Delayed' ? "bg-rose-50 text-rose-700 border-rose-200/50" :
                    "bg-zinc-100 text-zinc-700 border-zinc-200/50"
                  )}>
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredTasks.length === 0 && (
          <div className="p-8 text-center text-zinc-500 text-sm">
            No tasks found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
