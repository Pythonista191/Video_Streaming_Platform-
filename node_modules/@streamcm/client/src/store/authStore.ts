import { create } from 'zustand';

type AuthState = {
  userName: string | null;
  setUserName: (name: string | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  userName: null,
  setUserName: (name) => set({ userName: name })
}));
