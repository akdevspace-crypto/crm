import { create } from 'zustand';

interface QueueState {
  callsInQueue: number;
  emergencyAlerts: number;
  setQueueData: (data: Partial<QueueState>) => void;
}

export const useQueueStore = create<QueueState>((set) => ({
  callsInQueue: 0,
  emergencyAlerts: 0,
  setQueueData: (data) => set((state) => ({ ...state, ...data })),
}));
