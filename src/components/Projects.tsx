import React, { useState } from 'react';
import { Search, Plus, MoreVertical, Filter, ArrowUpRight, ArrowDownRight, Calendar, Users, DollarSign } from 'lucide-react';
import { projects } from '../data/mockData';
import { cn } from '../lib/utils';

export function Projects() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.manager.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">Projects</h1>
          <p className="text-zinc-500 mt-1">Manage and track all construction projects.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center bg-white border border-zinc-200 rounded-lg px-3 py-2 w-96 shadow-sm">
          <Search className="w-5 h-5 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search projects by name or manager..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent border-none outline-none ml-2 w-full text-sm text-zinc-700 placeholder:text-zinc-400"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-lg text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors shadow-sm">
          <Filter className="w-4 h-4 text-zinc-500" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map(project => {
          const isOverBudget = project.spent > project.budget;
          const progressColor = project.progress === 100 ? 'bg-emerald-500' : 
                                project.status === 'Delayed' ? 'bg-rose-500' : 'bg-indigo-500';
          
          return (
            <div key={project.id} className="bg-white rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className={cn(
                  "px-2.5 py-1 rounded-full text-xs font-medium",
                  project.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' :
                  project.status === 'In Progress' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/50' :
                  project.status === 'Delayed' ? 'bg-rose-50 text-rose-700 border border-rose-200/50' :
                  'bg-zinc-100 text-zinc-700 border border-zinc-200/50'
                )}>
                  {project.status}
                </div>
                <button className="text-zinc-400 hover:text-zinc-600 p-1 rounded-md hover:bg-zinc-100 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-lg font-semibold text-zinc-900 mb-1">{project.name}</h3>
              <p className="text-sm text-zinc-500 mb-6 flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                {project.manager}
              </p>

              <div className="space-y-4 mb-6 flex-1">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-zinc-500 font-medium">Progress</span>
                    <span className="text-zinc-900 font-semibold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-zinc-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className={cn("h-2 rounded-full transition-all duration-500", progressColor)} 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-zinc-50 rounded-xl p-3 border border-zinc-100">
                    <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-xs font-medium uppercase tracking-wider">Budget</span>
                    </div>
                    <p className="text-sm font-semibold text-zinc-900">${(project.budget / 1000000).toFixed(1)}M</p>
                  </div>
                  <div className={cn(
                    "rounded-xl p-3 border",
                    isOverBudget ? "bg-rose-50 border-rose-100" : "bg-zinc-50 border-zinc-100"
                  )}>
                    <div className={cn(
                      "flex items-center gap-1.5 mb-1",
                      isOverBudget ? "text-rose-600" : "text-zinc-500"
                    )}>
                      {isOverBudget ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      <span className="text-xs font-medium uppercase tracking-wider">Spent</span>
                    </div>
                    <p className={cn(
                      "text-sm font-semibold",
                      isOverBudget ? "text-rose-700" : "text-zinc-900"
                    )}>${(project.spent / 1000000).toFixed(1)}M</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-100 text-sm">
                <div className="flex items-center gap-2 text-zinc-500">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(project.endDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                </div>
                <button className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
