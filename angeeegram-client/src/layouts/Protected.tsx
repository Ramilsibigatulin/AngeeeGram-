import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { api } from "../lib/api";
import { useAuthStore } from "../store/auth";

export default function Protected({ children }: { children: React.ReactNode }) {
  const { isAuthed, setUser } = useAuthStore();
  const [checking, setChecking] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    let active = true;
    async function run() {
      const token = localStorage.getItem("ag_token");
      if (!token) {
        setChecking(false);
        nav({ to: "/auth/login", replace: true });
        return;
      }
      if (!isAuthed) {
        try {
          const r = await api.get("/auth/me");
          if (active) setUser(r.data);
        } catch {
          if (active) {
            setUser(null);
            localStorage.removeItem("ag_token");
            nav({ to: "/auth/login", replace: true });
          }
        }
      }
      if (active) setChecking(false);
    }
    run();
    return () => {
      active = false;
    };
  }, [isAuthed, nav, setUser]);

  if (checking) return <div className="text-white/70">Загрузка...</div>;
  if (!isAuthed) return null;
  return <>{children}</>;
}
