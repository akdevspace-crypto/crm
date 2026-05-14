"use client";

import { useState, useEffect, useRef } from 'react';
import { useConversationStore } from '@/store/conversationStore';
import { Send, PhoneCall, Check, CheckCheck, FileText, Sparkles, Mic, Paperclip, MoreVertical, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ConversationThread() {
  const { activeConversationId, conversations, messages, isMessagesLoading, addMessage } = useConversationStore();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find(c => c.id === activeConversationId);
  const activeMessages = activeConv ? (messages[activeConv.id] || []) : [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages]);

  const handleSend = async () => {
    if (!inputText.trim() || !activeConv) return;
    
    // Optimistic UI update
    const tempId = Date.now().toString();
    const tempMsg: any = {
      id: tempId,
      sender: 'agent',
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };
    
    addMessage(activeConv.id, tempMsg);
    setInputText('');

    try {
      const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
      
      // If channel is Email, send an actual email
      if (activeConv.channel === 'email') {
        await fetch(`http://${hostname}:4000/api/messages/send-email`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            conversationId: activeConv.id,
            customerEmail: activeConv.customerEmail || 'testingforcompany.0@gmail.com',
            subject: 'Reply from Support',
            message: tempMsg.content,
            agentId: 'agent_placeholder'
          })
        });
      } else if (activeConv.channel === 'whatsapp') {
        // Send actual WhatsApp via Twilio
        await fetch(`http://${hostname}:4000/api/messages/send-whatsapp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            conversationId: activeConv.id,
            message: tempMsg.content
          })
        });
      } else {
        // Standard WebRTC/Chat message
        await fetch(`http://${hostname}:4000/api/v1/messages/send`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            conversationId: activeConv.id,
            content: tempMsg.content,
            senderType: 'AGENT'
          })
        });
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  if (!activeConv) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
        <MessageCircle className="w-12 h-12 mb-4 opacity-20" />
        <p>Select a conversation to start messaging</p>
      </div>
    );
  }

  // Voice Call specific UI
  if (activeConv.channel === 'voice') {
    return (
      <div className="flex-1 flex flex-col bg-slate-50 dark:bg-black/20">
        <div className="flex-1 p-8 flex flex-col items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6 relative">
            <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-20"></div>
            <PhoneCall className="w-10 h-10 text-primary animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Live Call with {activeConv.customerName}</h2>
          <p className="text-slate-500 font-mono text-lg mb-8">03:14</p>
          
          <div className="flex gap-4">
            <button className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-rose-500/30 transition-all">
              End Call
            </button>
            <button className="bg-slate-200 dark:bg-slate-800 text-foreground px-6 py-3 rounded-full font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-all">
              Mute
            </button>
            <button className="bg-slate-200 dark:bg-slate-800 text-foreground px-6 py-3 rounded-full font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-all">
              Hold
            </button>
          </div>
        </div>
        
        {/* Live Transcription Box */}
        <div className="h-64 border-t border-border bg-card p-6 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4 text-slate-500">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wider">Live AI Transcription</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 italic">
            Customer: "Yes, I am looking at the billing statement right now..."
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 dark:bg-black/20">
      {/* Header */}
      <div className="h-16 border-b border-border bg-card px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-bold">{activeConv.customerName}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-border uppercase tracking-wide">
            {activeConv.channel}
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"><PhoneCall className="w-4 h-4" /></button>
          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"><MoreVertical className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {isMessagesLoading ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
            <p>Decrypting conversation history...</p>
          </div>
        ) : (
          <AnimatePresence>
            {activeMessages.map((msg) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id} 
                className={`flex flex-col ${msg.sender === 'agent' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[70%] p-3 rounded-2xl ${
                  msg.sender === 'agent' 
                    ? 'bg-primary text-primary-foreground rounded-br-sm' 
                    : 'bg-card border border-border rounded-bl-sm shadow-sm'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>
                <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400">
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'agent' && (
                    msg.status === 'read' ? <CheckCheck className="w-3 h-3 text-blue-500" /> : <Check className="w-3 h-3" />
                  )}
                </div>
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </AnimatePresence>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-card border-t border-border shrink-0">
        {/* AI Suggestion Chip */}
        <div className="mb-3 flex items-center gap-2">
          <button className="text-xs bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors">
            <Sparkles className="w-3 h-3" /> AI: Suggest Reschedule Option
          </button>
        </div>
        
        <div className="flex items-end gap-2 bg-slate-50 dark:bg-slate-900 border border-border rounded-2xl p-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <button className="p-2 text-slate-400 hover:text-foreground transition-colors"><Paperclip className="w-5 h-5" /></button>
          <textarea 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Type your message..."
            className="flex-1 max-h-32 min-h-[40px] bg-transparent resize-none outline-none text-sm py-2 px-1"
            rows={1}
          />
          <button className="p-2 text-slate-400 hover:text-foreground transition-colors"><Mic className="w-5 h-5" /></button>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="p-2 bg-primary text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:hover:bg-primary transition-colors shadow-sm"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { MessageCircle } from 'lucide-react';
