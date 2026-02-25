import React from 'react';
import { Bell, Search, User } from 'lucide-react';

export function Topbar() {
  return (
    <div className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-8">
      <div className="flex items-center bg-zinc-100 rounded-lg px-3 py-2 w-96">
        <Search className="w-5 h-5 text-zinc-400" />
        <input 
          type="text" 
          placeholder="Search projects, tasks, or team members..." 
          className="bg-transparent border-none outline-none ml-2 w-full text-sm text-zinc-700 placeholder:text-zinc-400"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 rounded-full hover:bg-zinc-100 transition-colors">
          <Bell className="w-5 h-5 text-zinc-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-zinc-200 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-semibold text-sm">
            SJ
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-zinc-900">Sarah Jenkins</span>
            <span className="text-xs text-zinc-500">Project Manager</span>
          </div>
        </div>
      </div>
    </div>
  );
}
