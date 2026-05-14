"use client";

import { Search, Bell, Clock, AlertTriangle } from 'lucide-react';
import { useQueueStore } from '@/store/queueStore';
import { motion } from 'framer-motion';

export function Navbar() {
  const { callsInQueue, emergencyAlerts } = useQueueStore();
  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="h-20 bg-card border-b border-border flex items-center justify-between px-8 z-10 sticky top-0 shadow-sm shadow-black/5">
      {/* Global Search */}
      <div className="max-w-md w-full relative group">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder="Search customers, cases, or tickets (Press /)" 
          className="w-full bg-slate-100 dark:bg-slate-900 border border-transparent focus:border-primary focus:bg-white dark:focus:bg-slate-950 rounded-full pl-12 pr-4 py-2.5 text-sm outline-none transition-all shadow-inner"
        />
      </div>

      {/* Action Area */}
      <div className="flex items-center gap-6">
        {/* Alerts & Metrics */}
        <div className="flex gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-semibold transition-colors ${emergencyAlerts > 0 ? 'bg-rose-100/50 border-rose-200 text-rose-700 dark:bg-rose-900/30 dark:border-rose-800 dark:text-rose-400' : 'bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400'}`}
          >
            <AlertTriangle className={`w-4 h-4 ${emergencyAlerts > 0 ? 'text-rose-500 animate-pulse' : ''}`} />
            {emergencyAlerts} Emergencies
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-400"
          >
            <div className={`w-2 h-2 rounded-full ${callsInQueue > 0 ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></div>
            {callsInQueue} in Queue
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-border"></div>

        {/* Clock & Notifications */}
        <div className="flex items-center gap-5">
          <div className="text-sm font-bold font-mono tracking-tighter flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Clock className="w-4 h-4 text-primary" />
            {timeStr}
          </div>
          <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 border border-white dark:border-slate-900"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
