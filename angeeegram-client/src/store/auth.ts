import { create } from "zustand";

type User = { id: string; username: string; name: string; avatarUrl?: string };

type AuthState = {
  user: User | null;
  isAuthed: boolean;
  loginLocal: (user: User, token: string) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthed: false,
  loginLocal: (user, token) => {
    localStorage.setItem("ag_token", token);
    set({ user, isAuthed: true });
  },
  setUser: (user) => set({ user, isAuthed: !!user }),
  logout: () => {
    localStorage.removeItem("ag_token");
    set({ user: null, isAuthed: false });
  },
}));
