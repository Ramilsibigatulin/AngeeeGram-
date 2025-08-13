import { create } from "zustand";

type User = {
  id: string;
  username: string;
  name: string;
  avatarUrl?: string;
};

type AuthState = {
  user: User | null;
  isAuthed: boolean;
  login: (u: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthed: false,
  login: (user) => set({ user, isAuthed: true }),
  logout: () => set({ user: null, isAuthed: false }),
}));
