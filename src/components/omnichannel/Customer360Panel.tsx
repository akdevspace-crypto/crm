"use client";

import { useConversationStore } from '@/store/conversationStore';
import { User, ShieldAlert, Activity, FileText, HeartPulse } from 'lucide-react';

export function Customer360Panel() {
  const { activeConversationId, conversations } = useConversationStore();
  const activeConv = conversations.find(c => c.id === activeConversationId);

  if (!activeConv) {
    return <div className="w-80 h-full border-l border-border bg-card shrink-0"></div>;
  }

  return (
    <div className="w-80 h-full border-l border-border bg-card flex flex-col shrink-0 overflow-y-auto">
      {/* Profile Header */}
      <div className="p-6 border-b border-border text-center">
        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(activeConv.customerName)}&background=f4f4f5&color=09090b&size=128`} alt="Avatar" className="w-20 h-20 rounded-full mx-auto mb-4 border border-border" />
        <h3 className="font-bold text-lg">{activeConv.customerName}</h3>
        <p className="text-xs text-slate-500 mb-4">Member since Oct 2024</p>
        
        <div className="flex gap-2 justify-center">
          <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs px-2 py-1 rounded font-semibold border border-emerald-200 dark:border-emerald-800">
            Premium Plan
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Contact Info */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <User className="w-3 h-3" /> Details
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Phone</span><span className="font-medium">+1 555-019-2831</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Email</span><span className="font-medium truncate ml-4">martha@example.com</span></div>
            <div className="flex justify-between"><span className="text-slate-500">ID</span><span className="font-mono text-xs">CUST-8921-A</span></div>
          </div>
        </div>

        {/* Medical Notes */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-2">
            <HeartPulse className="w-3 h-3" /> Care Notes
          </h4>
          <div className="bg-rose-50 dark:bg-rose-950/20 p-3 rounded-xl border border-rose-100 dark:border-rose-900/50 text-sm">
            <p className="text-rose-800 dark:text-rose-300">Requires wheelchair assistance. Severe allergy to penicillin. Diabetic.</p>
          </div>
        </div>

        {/* AI Insights */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-3 flex items-center gap-2">
            <Activity className="w-3 h-3" /> AI Analysis
          </h4>
          <div className="space-y-3">
            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-border">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold text-slate-500">Sentiment</span>
                <span className="text-xs font-bold text-amber-500">Frustrated</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5"><div className="bg-amber-500 h-1.5 rounded-full w-[40%]"></div></div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-border text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <span className="font-bold text-foreground">Summary:</span> Caller has repeatedly requested rescheduling of the home nurse. Recommended to escalate to supervisor if not resolved today.
            </div>
          </div>
        </div>

        {/* Recent Tickets */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <FileText className="w-3 h-3" /> Recent Tickets
          </h4>
          <div className="space-y-2">
            <div className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg cursor-pointer border border-transparent hover:border-border transition-all">
              <div className="flex justify-between text-sm mb-1"><span className="font-semibold">#TCK-889</span> <span className="text-emerald-500 text-xs">Closed</span></div>
              <p className="text-xs text-slate-500 truncate">Billing inquiry for Oct.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
