import { create } from 'zustand';

interface AudioState {
  isMuted: boolean;
  isStarted: boolean;
  setMuted: (muted: boolean) => void;
  start: () => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  isMuted: false,
  isStarted: true,
  setMuted: (muted) => set({ isMuted: muted }),
  start: () => set({ isStarted: true }),
}));
