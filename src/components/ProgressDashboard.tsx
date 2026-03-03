import React from 'react';
import { CheckCircle, Clock, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

interface ProgressDashboardProps {
  totalTasks: number;
  completedTasks: number;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  totalTasks,
  completedTasks
}) => {
  const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" id="progress-dashboard">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 flex items-center gap-4"
      >
        <div className="p-3 bg-indigo-100 rounded-2xl">
          <Clock className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Tasks</p>
          <p className="text-2xl font-bold text-slate-800">{totalTasks}</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6 flex items-center gap-4"
      >
        <div className="p-3 bg-emerald-100 rounded-2xl">
          <CheckCircle className="w-6 h-6 text-emerald-600" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Completed</p>
          <p className="text-2xl font-bold text-slate-800">{completedTasks}</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-xl">
              <BarChart3 className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Progress</p>
          </div>
          <span className="text-lg font-bold text-indigo-600">{percentage}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-indigo-600 h-full rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
};
