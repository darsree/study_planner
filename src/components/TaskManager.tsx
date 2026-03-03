import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, ListTodo } from 'lucide-react';
import { Task, Subject } from '../types';

interface TaskManagerProps {
  tasks: Task[];
  subjects: Subject[];
  onAddTask: (name: string, subjectId: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export const TaskManager: React.FC<TaskManagerProps> = ({
  tasks,
  subjects,
  onAddTask,
  onToggleTask,
  onDeleteTask
}) => {
  const [taskName, setTaskName] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskName.trim() && selectedSubject) {
      onAddTask(taskName.trim(), selectedSubject);
      setTaskName('');
    }
  };

  const getSubjectName = (id: string) => {
    return subjects.find(s => s.id === id)?.name || 'Unknown';
  };

  return (
    <div className="glass-card p-6 h-full" id="task-manager">
      <div className="flex items-center gap-2 mb-6">
        <ListTodo className="w-5 h-5 text-indigo-600" />
        <h2 className="text-xl font-semibold">Tasks</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all min-w-[150px]"
          >
            <option value="">Select Subject</option>
            {subjects.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <button
            type="submit"
            disabled={!taskName.trim() || !selectedSubject}
            className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm flex items-center justify-center gap-2"
            id="add-task-btn"
          >
            <Plus className="w-5 h-5" />
            <span>Add</span>
          </button>
        </div>
      </form>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <ListTodo className="w-6 h-6 text-slate-400" />
            </div>
            <p className="text-slate-400 italic">No tasks yet. Start by adding one!</p>
          </div>
        ) : (
          tasks.sort((a, b) => b.createdAt - a.createdAt).map(task => (
            <div 
              key={task.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all group ${
                task.completed 
                ? 'bg-slate-50 border-slate-100 opacity-75' 
                : 'bg-white border-slate-200 hover:border-indigo-200 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button 
                  onClick={() => onToggleTask(task.id)}
                  className={`transition-colors ${task.completed ? 'text-emerald-500' : 'text-slate-300 hover:text-indigo-500'}`}
                >
                  {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                </button>
                <div className="flex flex-col">
                  <span className={`font-medium transition-all ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                    {task.name}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 mt-0.5">
                    {getSubjectName(task.subjectId)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onDeleteTask(task.id)}
                className="p-2 text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"
                title="Delete Task"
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
