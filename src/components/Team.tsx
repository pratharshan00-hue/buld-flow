import React, { useState } from 'react';
import { Search, Plus, Mail, Phone, Building2, MoreHorizontal } from 'lucide-react';
import { team } from '../data/mockData';
import { cn } from '../lib/utils';

export function Team() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTeam = team.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">Team Directory</h1>
          <p className="text-zinc-500 mt-1">Manage team members and their assignments.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Member
        </button>
      </div>

      <div className="flex items-center bg-white border border-zinc-200 rounded-lg px-3 py-2 w-96 shadow-sm">
        <Search className="w-5 h-5 text-zinc-400" />
        <input 
          type="text" 
          placeholder="Search by name or role..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none outline-none ml-2 w-full text-sm text-zinc-700 placeholder:text-zinc-400"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTeam.map(member => (
          <div key={member.id} className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 flex flex-col items-center text-center relative group hover:shadow-md transition-shadow">
            <button className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 p-1 rounded-md hover:bg-zinc-100 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
            
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl font-semibold text-indigo-700 mb-4 shadow-sm border border-white">
              {member.name.split(' ').map(n => n[0]).join('')}
            </div>
            
            <h3 className="text-lg font-semibold text-zinc-900 mb-1">{member.name}</h3>
            <p className="text-sm text-zinc-500 font-medium mb-6">{member.role}</p>
            
            <div className="w-full space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-zinc-600 bg-zinc-50 p-2.5 rounded-lg border border-zinc-100">
                <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="truncate">{member.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-600 bg-zinc-50 p-2.5 rounded-lg border border-zinc-100">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>{member.phone}</span>
              </div>
            </div>
            
            <div className="mt-auto w-full pt-4 border-t border-zinc-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Building2 className="w-4 h-4" />
                <span>Active Projects</span>
              </div>
              <span className="bg-indigo-50 text-indigo-700 font-semibold px-2.5 py-1 rounded-md text-xs border border-indigo-100">
                {member.activeProjects}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {filteredTeam.length === 0 && (
        <div className="text-center py-12 text-zinc-500">
          No team members found matching your search.
        </div>
      )}
    </div>
  );
}
