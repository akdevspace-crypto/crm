import { create } from 'zustand';

export type ChannelType = 'whatsapp' | 'voice' | 'email' | 'sms' | 'chat';

export interface Message {
  id: string;
  sender: 'agent' | 'customer' | 'system';
  content: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
  aiSuggested?: boolean;
}

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail?: string;
  channel: ChannelType;
  lastMessage: string;
  unreadCount: number;
  priority: 'low' | 'normal' | 'high' | 'emergency';
  status: 'open' | 'pending' | 'resolved';
  timestamp: string;
}

interface ConversationState {
  conversations: Conversation[];
  activeConversationId: string | null;
  messages: Record<string, Message[]>;
  isLoading: boolean;
  isMessagesLoading: boolean;
  error: string | null;
  fetchConversations: () => Promise<void>;
  fetchMessages: (conversationId: string) => Promise<void>;
  setActiveConversation: (id: string) => void;
  addMessage: (conversationId: string, message: Message) => void;
  handleIncomingMessage: (payload: any) => void;
  markAsRead: (conversationId: string) => void;
}

export const useConversationStore = create<ConversationState>((set) => ({
  conversations: [],
  activeConversationId: null,
  messages: {},
  isLoading: false,
  isMessagesLoading: false,
  error: null,
  
  fetchConversations: async () => {
    set({ isLoading: true, error: null });
    try {
      const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
      const res = await fetch(`http://${hostname}:4000/api/v1/conversations`);
      if (!res.ok) throw new Error('Failed to fetch conversations');
      const data = await res.json();
      set({ conversations: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchMessages: async (conversationId: string) => {
    set({ isMessagesLoading: true, error: null });
    try {
      const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
      const res = await fetch(`http://${hostname}:4000/api/v1/conversations/${conversationId}/messages`);
      if (!res.ok) throw new Error('Failed to fetch messages');
      const data = await res.json();
      set((state) => ({
        messages: { ...state.messages, [conversationId]: data },
        isMessagesLoading: false
      }));
    } catch (err: any) {
      set({ error: err.message, isMessagesLoading: false });
    }
  },

  setActiveConversation: (id) => set({ activeConversationId: id }),
  addMessage: (conversationId, message) => set((state) => ({
    messages: {
      ...state.messages,
      [conversationId]: [...(state.messages[conversationId] || []), message]
    }
  })),
  
  handleIncomingMessage: (payload) => set((state) => {
    const { conversation, message, customer } = payload;
    
    // 1. Append message to chat thread if it exists
    const updatedMessages = {
      ...state.messages,
      [conversation.id]: [
        ...(state.messages[conversation.id] || []),
        {
          id: message.id,
          sender: message.senderType.toLowerCase(),
          content: message.content,
          timestamp: new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: message.status.toLowerCase()
        }
      ]
    };

    // 2. Format conversation for the Inbox
    const formattedConv: Conversation = {
      id: conversation.id,
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email || 'unknown@example.com',
      channel: conversation.channel.toLowerCase() as ChannelType,
      lastMessage: message.content,
      unreadCount: state.activeConversationId === conversation.id ? 0 : conversation.unreadCount,
      priority: conversation.priority.toLowerCase(),
      status: conversation.status.toLowerCase(),
      timestamp: new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // 3. Reorder conversations: Move to top or add new
    const existingIndex = state.conversations.findIndex(c => c.id === conversation.id);
    let newConversations = [...state.conversations];
    
    if (existingIndex > -1) {
      newConversations.splice(existingIndex, 1);
    }
    newConversations.unshift(formattedConv);

    return {
      messages: updatedMessages,
      conversations: newConversations
    };
  }),

  markAsRead: (conversationId) => set((state) => ({
    conversations: state.conversations.map(c => 
      c.id === conversationId ? { ...c, unreadCount: 0 } : c
    )
  })),
}));
