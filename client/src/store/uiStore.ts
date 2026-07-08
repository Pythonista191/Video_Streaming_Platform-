import { create } from 'zustand';

type UIState = {
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
  uploadProgress: number;
  setUploadProgress: (value: number) => void;
};

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  setMobileMenuOpen: (value) => set({ isMobileMenuOpen: value }),
  uploadProgress: 0,
  setUploadProgress: (value) => set({ uploadProgress: value })
}));
