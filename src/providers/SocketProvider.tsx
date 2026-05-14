"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/store/authStore';
import { useConversationStore } from '@/store/conversationStore';

interface SocketContextProps {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextProps>({
  socket: null,
  isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const { user } = useAuthStore();

  useEffect(() => {
    if (!user) return; // Only connect if authenticated

    const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    const socketInstance = io(`http://${hostname}:4000`, {
      transports: ['websocket'],
      auth: {
        agentId: user.id,
      }
    });

    socketInstance.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to Realtime Call Service via WebSockets');
    });

    socketInstance.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from WebSockets');
    });

    // Realtime CRM Events
    socketInstance.on('new_message', (data) => {
      console.log('New realtime message received:', data);
    });

    socketInstance.on('newWhatsAppMessage', (payload) => {
      console.log('WhatsApp Live Payload:', payload);
      useConversationStore.getState().handleIncomingMessage(payload);
    });

    socketInstance.on('newEmailMessage', (payload) => {
      console.log('Email Live Payload:', payload);
      useConversationStore.getState().handleIncomingMessage(payload);
    });

    socketInstance.on('incoming_call', (data) => {
      console.log('Incoming WebRTC Exotel Call:', data);
      // We can trigger an incoming call modal here or update useCallStore
    });

    socketInstance.on('agent_status_update', (data) => {
      console.log('Agent status synced via Redis:', data);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.removeAllListeners();
      socketInstance.disconnect();
    };
  }, [user]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};
