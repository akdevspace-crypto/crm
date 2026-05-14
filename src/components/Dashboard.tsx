"use client";

import { useCallStore } from '../store/useCallStore';
import { PhoneCall, PhoneForwarded, Clock, ShieldAlert, Sparkles, User, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Dashboard() {
  const { status, activeCall } = useCallStore();

  return (
    <div className="flex-1 p-8 overflow-y-auto bg-background/50 relative">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Omnichannel Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage incoming requests and elderly care operations.</p>
        </div>
        
        {/* Top Stats */}
        <div className="flex gap-4">
          <div className="bg-card border border-border px-4 py-2 rounded-xl shadow-sm flex items-center gap-3">
            <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">SLA Met</p>
              <p className="font-bold">98.2%</p>
            </div>
          </div>
          <div className="bg-card border border-border px-4 py-2 rounded-xl shadow-sm flex items-center gap-3">
            <div className="bg-rose-100 dark:bg-rose-900/30 p-2 rounded-lg">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Wait Time</p>
              <p className="font-bold">0m 45s</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column - Active Call / Queue */}
        <div className="xl:col-span-2 space-y-8">
          
          <AnimatePresence mode="popLayout">
            {activeCall ? (
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-card rounded-3xl border border-primary/20 shadow-xl shadow-primary/5 p-6 overflow-hidden relative"
              >
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>

                <div className="flex items-start justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/30 relative">
                      <PhoneCall className="w-8 h-8 text-white animate-pulse" />
                      <div className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm shadow-rose-500/50">
                        {activeCall.priority === 1 ? 'EMERGENCY' : 'LIVE'}
                      </div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{activeCall.from}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700">
                          {activeCall.queue.toUpperCase()}
                        </span>
                        <span className="flex items-center gap-1 text-slate-500 text-sm">
                          <Clock className="w-3 h-3" />
                          02:14
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-rose-500/30 transition-all flex items-center gap-2">
                      <PhoneCall className="w-5 h-5 rotate-[135deg]" />
                      End Call
                    </button>
                    <button className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-foreground px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-2">
                      <PhoneForwarded className="w-5 h-5" />
                      Transfer
                    </button>
                  </div>
                </div>

                {/* AI Transcription Snippet */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-500">Live AI Transcription</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg rounded-tl-none border border-slate-100 dark:border-slate-800 inline-block">
                      <p className="text-sm">Hello, I need help with scheduling a home nurse for my mother tomorrow.</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="bg-primary/10 dark:bg-primary/20 text-primary-foreground dark:text-blue-100 p-3 rounded-lg rounded-tr-none border border-primary/20 inline-block">
                        <p className="text-sm">Absolutely, I can help with that. Could you confirm her member ID?</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="bg-card rounded-3xl border border-border p-12 text-center shadow-sm flex flex-col items-center justify-center min-h-[400px]"
              >
                <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
                  <PhoneCall className="w-10 h-10 text-slate-400" />
                </div>
                <h2 className="text-xl font-bold mb-2">Waiting for calls</h2>
                <p className="text-slate-500 max-w-sm">You are currently set to {status}. Incoming calls from Exotel will appear here automatically.</p>
                {status !== 'AVAILABLE' && (
                  <button className="mt-6 bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium shadow-lg shadow-primary/30 transition-all">
                    Go Available
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column - Customer Profile 360 */}
        <div className="space-y-6">
          <div className="bg-card rounded-3xl border border-border shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-lg">Customer 360</h3>
            </div>
            
            {activeCall ? (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <img src="https://ui-avatars.com/api/?name=Martha+Kent&background=f4f4f5&color=09090b" alt="Customer" className="w-14 h-14 rounded-full border border-border" />
                  <div>
                    <h4 className="font-bold text-lg">Martha Kent</h4>
                    <p className="text-sm text-slate-500">+1 (555) 019-2831</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <p className="text-xs text-slate-500 font-medium mb-1">Plan</p>
                    <p className="font-bold text-sm">Premium Care</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <p className="text-xs text-slate-500 font-medium mb-1">Status</p>
                    <p className="font-bold text-sm text-emerald-600">Active</p>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-500" />
                    Medical Notes
                  </h5>
                  <div className="bg-rose-50 dark:bg-rose-950/30 p-3 rounded-xl border border-rose-100 dark:border-rose-900/50">
                    <p className="text-sm text-rose-800 dark:text-rose-200">Diabetic. Requires wheelchair assistance for mobility. Emergency contact: Clark Kent (Son).</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 text-slate-500">
                <p className="text-sm">Profile will load automatically when a call connects.</p>
              </div>
            )}
          </div>
          
          {/* Recent Tickets Widget */}
          <div className="bg-card rounded-3xl border border-border shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-lg">Recent Tickets</h3>
            </div>
            {activeCall ? (
              <div className="space-y-3">
                <div className="p-3 border border-border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-bold">#TCK-8921</span>
                    <span className="text-xs bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full font-medium">Resolved</span>
                  </div>
                  <p className="text-xs text-slate-500">Missed physiotherapy appointment.</p>
                </div>
                <div className="p-3 border border-border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-bold">#TCK-8854</span>
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-full font-medium">Closed</span>
                  </div>
                  <p className="text-xs text-slate-500">Billing inquiry regarding Home Care plan.</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-slate-500">
                <p className="text-sm">No active customer selected.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Absolute Dummy trigger for demonstration (remove in prod) */}
      {!activeCall && (
        <button 
          onClick={() => useCallStore.getState().setActiveCall({ callSid: 'CS123', from: '+1 (555) 019-2831', queue: 'home_care', priority: 2, duration: 0 })}
          className="fixed bottom-6 right-6 bg-slate-800 text-white px-4 py-2 rounded-lg text-xs font-mono shadow-xl opacity-50 hover:opacity-100"
        >
          Dev: Simulate Incoming Call
        </button>
      )}
    </div>
  );
}
