import React, { useState } from 'react';
import { Search, Plus, FileText, FileImage, FileCode, MoreVertical, Download, Trash2, Folder } from 'lucide-react';
import { cn } from '../lib/utils';

const documents = [
  { id: '1', name: 'Site Plan v2.pdf', type: 'pdf', size: '4.2 MB', date: '2023-10-25', project: 'Downtown Highrise', uploadedBy: 'Elena Rodriguez' },
  { id: '2', name: 'Electrical Schematics.dwg', type: 'cad', size: '12.8 MB', date: '2023-10-24', project: 'Downtown Highrise', uploadedBy: 'David Miller' },
  { id: '3', name: 'Q3 Budget Report.xlsx', type: 'excel', size: '1.1 MB', date: '2023-10-20', project: 'All Projects', uploadedBy: 'Sarah Jenkins' },
  { id: '4', name: 'Permit Application.pdf', type: 'pdf', size: '2.5 MB', date: '2023-10-18', project: 'Riverside Apartments', uploadedBy: 'Mike Chen' },
  { id: '5', name: 'Foundation Photos.zip', type: 'archive', size: '45.6 MB', date: '2023-10-15', project: 'Tech Park Phase 2', uploadedBy: 'John Doe' },
];

export function Documents() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    doc.project.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIcon = (type: string) => {
    switch(type) {
      case 'pdf': return <FileText className="w-5 h-5 text-rose-500" />;
      case 'excel': return <FileCode className="w-5 h-5 text-emerald-500" />;
      case 'cad': return <FileImage className="w-5 h-5 text-indigo-500" />;
      case 'archive': return <Folder className="w-5 h-5 text-amber-500" />;
      default: return <FileText className="w-5 h-5 text-zinc-500" />;
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">Documents</h1>
          <p className="text-zinc-500 mt-1">Manage blueprints, permits, and project files.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Upload File
        </button>
      </div>

      <div className="flex items-center bg-white border border-zinc-200 rounded-lg px-3 py-2 w-96 shadow-sm">
        <Search className="w-5 h-5 text-zinc-400" />
        <input 
          type="text" 
          placeholder="Search documents by name or project..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none outline-none ml-2 w-full text-sm text-zinc-700 placeholder:text-zinc-400"
        />
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/50">
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Project</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Size</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Uploaded By</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {filteredDocs.map(doc => (
              <tr key={doc.id} className="hover:bg-zinc-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-100 rounded-lg shrink-0">
                      {getIcon(doc.type)}
                    </div>
                    <span className="font-medium text-sm text-zinc-900">{doc.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600">{doc.project}</td>
                <td className="px-6 py-4 text-sm text-zinc-500">{doc.size}</td>
                <td className="px-6 py-4 text-sm text-zinc-600">{doc.uploadedBy}</td>
                <td className="px-6 py-4 text-sm text-zinc-500">
                  {new Date(doc.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-md transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredDocs.length === 0 && (
          <div className="p-8 text-center text-zinc-500 text-sm">
            No documents found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
