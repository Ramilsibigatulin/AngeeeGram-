import { Link, useNavigate } from "@tanstack/react-router";
import Button from "../ui/Button";
import { useAuthStore } from "../store/auth";
import Avatar from "./Avatar";
import { quickDemoAuth } from "../services/quickLogin";

export function Navbar() {
  const { isAuthed, user, loginLocal, logout } = useAuthStore();
  const nav = useNavigate();

  const handleQuickLogin = async () => {
    try {
      const { user, token } = await quickDemoAuth();
      loginLocal(user, token);
      nav({ to: "/", replace: true });
    } catch (e) {
      console.error(e);
      alert("Не удалось выполнить быстрый вход. Проверь сервер: http://localhost:4000");
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <div className="container mx-auto h-16 flex items-center justify-between px-4">
        <Link to="/" className="font-semibold tracking-tight text-lg">
          <span className="text-gradient" style={{ fontFamily: "var(--font-brand)" }}>
            AngeeeGram
          </span>
        </Link>

        {isAuthed ? (
          <div className="flex items-center gap-3">
            <Link to="/search" className="text-white/70 hover:text-white">Поиск</Link>
            <Link
              to="/u/$username"
              params={{ username: user!.username }}
              className="flex items-center gap-2"
            >
              <Avatar src={user?.avatarUrl} alt={user?.name} size={34} />
              <span className="text-sm text-white/80">{user?.name}</span>
            </Link>
            <Button variant="outline" onClick={() => logout()}>Выйти</Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleQuickLogin}>Быстрый вход</Button>
            <Button asChild>
              <Link to="/auth/login">Войти</Link>
            </Button>
          </div>
        )}
      </div>
      <div className="h-[1px] w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent)]" />
    </header>
  );
}
