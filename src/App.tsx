import { useState, useEffect } from 'react';
import { GraduationCap, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';
import { Subject, Task } from './types';
import { SubjectManager } from './components/SubjectManager';
import { TaskManager } from './components/TaskManager';
import { ProgressDashboard } from './components/ProgressDashboard';

export default function App() {
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('studyflow_subjects');
    return saved ? JSON.parse(saved) : [];
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('studyflow_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('studyflow_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('studyflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addSubject = (name: string) => {
    const newSubject: Subject = {
      id: crypto.randomUUID(),
      name,
      color: 'bg-indigo-500' // Default color, handled by index in SubjectManager
    };
    setSubjects([...subjects, newSubject]);
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
    // Also delete tasks associated with this subject
    setTasks(tasks.filter(t => t.subjectId !== id));
  };

  const addTask = (name: string, subjectId: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      name,
      subjectId,
      completed: false,
      createdAt: Date.now()
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">StudyFlow</h1>
          </div>
          <div className="flex items-center gap-4 text-slate-500">
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-sm font-medium hidden sm:inline">Dashboard</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Welcome back!</h2>
          <p className="text-slate-500 mt-1">Here's what's on your study schedule today.</p>
        </div>

        {/* Progress Overview */}
        <ProgressDashboard 
          totalTasks={tasks.length} 
          completedTasks={completedTasks} 
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Subjects Sidebar */}
          <div className="lg:col-span-4">
            <SubjectManager 
              subjects={subjects} 
              onAddSubject={addSubject} 
              onDeleteSubject={deleteSubject} 
            />
          </div>

          {/* Tasks Main Area */}
          <div className="lg:col-span-8">
            <TaskManager 
              tasks={tasks}
              subjects={subjects}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} StudyFlow Planner • Stay Focused, Stay Productive</p>
      </footer>
    </div>
  );
}
