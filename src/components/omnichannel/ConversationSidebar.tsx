"use client";

import { useState, useEffect } from 'react';
import { useConversationStore } from '@/store/conversationStore';
import { Phone, MessageCircle, Mail, MessageSquare, AlertCircle, Filter, Search, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ChannelIcon = ({ channel }: { channel: string }) => {
  switch (channel) {
    case 'whatsapp': return <MessageCircle className="w-4 h-4 text-green-500" />;
    case 'voice': return <Phone className="w-4 h-4 text-blue-500" />;
    case 'email': return <Mail className="w-4 h-4 text-purple-500" />;
    case 'sms': return <MessageSquare className="w-4 h-4 text-amber-500" />;
    default: return <MessageCircle className="w-4 h-4 text-slate-500" />;
  }
};

export function ConversationSidebar() {
  const { conversations, activeConversationId, isLoading, fetchConversations, fetchMessages, setActiveConversation, markAsRead } = useConversationStore();

  useEffect(() => {
    fetchConversations();
  }, []);

  const handleSelect = (id: string) => {
    setActiveConversation(id);
    markAsRead(id);
    fetchMessages(id);
  };

  return (
    <div className="w-80 h-full border-r border-border bg-card flex flex-col shrink-0">
      <div className="p-4 border-b border-border space-y-4">
        <h2 className="font-bold text-lg">Unified Inbox</h2>
        <div className="relative group">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search messages..." 
            className="w-full bg-slate-100 dark:bg-slate-900 border border-transparent focus:border-primary rounded-lg pl-9 pr-3 py-2 text-sm outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-3 py-1 bg-slate-800 text-white text-xs rounded-full whitespace-nowrap">All</button>
          <button className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 text-xs rounded-full whitespace-nowrap">Unread</button>
          <button className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-xs rounded-full whitespace-nowrap">Emergency</button>
          <button className="p-1 text-slate-400 hover:text-foreground ml-auto"><Filter className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin mb-2" />
            <span className="text-sm">Syncing with CRM...</span>
          </div>
        ) : conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-400">
            <span className="text-sm">No active conversations</span>
          </div>
        ) : (
          conversations.map((conv) => (
            <motion.div
              key={conv.id}
              onClick={() => handleSelect(conv.id)}
              whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
              className={`p-4 border-b border-slate-100 dark:border-slate-800/50 cursor-pointer transition-colors relative ${activeConversationId === conv.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                  <ChannelIcon channel={conv.channel} />
                  <span className="font-semibold text-sm truncate max-w-[140px]">{conv.customerName}</span>
                  {conv.priority === 'emergency' && <AlertCircle className="w-3 h-3 text-rose-500" />}
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{conv.timestamp}</span>
              </div>
              <div className="flex justify-between items-center mt-1.5">
                <p className={`text-xs truncate pr-4 ${conv.unreadCount > 0 ? 'font-semibold text-foreground' : 'text-slate-500'}`}>
                  {conv.lastMessage}
                </p>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 flex items-center justify-center bg-primary text-white text-[10px] font-bold rounded-full shrink-0">
                    {conv.unreadCount}
                  </span>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
