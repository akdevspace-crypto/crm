import { create } from 'zustand';

interface CallState {
  status: 'OFFLINE' | 'AVAILABLE' | 'BUSY' | 'ON_CALL' | 'WRAP_UP';
  activeCall: null | {
    callSid: string;
    from: string;
    queue: string;
    priority: number;
    duration: number;
  };
  setStatus: (status: CallState['status']) => void;
  setActiveCall: (call: CallState['activeCall']) => void;
}

export const useCallStore = create<CallState>((set) => ({
  status: 'OFFLINE',
  activeCall: null,
  setStatus: (status) => set({ status }),
  setActiveCall: (call) => set({ activeCall: call }),
}));
