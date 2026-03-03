import React, { useState } from 'react';
import { Plus, Trash2, BookOpen } from 'lucide-react';
import { Subject } from '../types';

interface SubjectManagerProps {
  subjects: Subject[];
  onAddSubject: (name: string) => void;
  onDeleteSubject: (id: string) => void;
}

const COLORS = [
  'bg-blue-500', 'bg-purple-500', 'bg-emerald-500', 
  'bg-amber-500', 'bg-rose-500', 'bg-indigo-500',
  'bg-cyan-500', 'bg-orange-500'
];

export const SubjectManager: React.FC<SubjectManagerProps> = ({ 
  subjects, 
  onAddSubject, 
  onDeleteSubject 
}) => {
  const [newSubject, setNewSubject] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSubject.trim()) {
      onAddSubject(newSubject.trim());
      setNewSubject('');
    }
  };

  return (
    <div className="glass-card p-6 h-full" id="subject-manager">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen className="w-5 h-5 text-indigo-600" />
        <h2 className="text-xl font-semibold">Subjects</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          placeholder="New subject name..."
          className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
        />
        <button
          type="submit"
          disabled={!newSubject.trim()}
          className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          id="add-subject-btn"
        >
          <Plus className="w-6 h-6" />
        </button>
      </form>

      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {subjects.length === 0 ? (
          <p className="text-slate-400 text-center py-8 italic">No subjects added yet.</p>
        ) : (
          subjects.map((subject, index) => (
            <div 
              key={subject.id}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 group hover:border-indigo-200 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${COLORS[index % COLORS.length]}`} />
                <span className="font-medium text-slate-700">{subject.name}</span>
              </div>
              <button
                onClick={() => onDeleteSubject(subject.id)}
                className="p-1.5 text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"
                title="Delete Subject"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
