import { Link } from "@tanstack/react-router";
import Button from "../ui/Button";
import { useAuthStore } from "../store/auth";
import Avatar from "./Avatar";

export function Navbar() {
  const { isAuthed, user, login, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="container mx-auto h-16 flex items-center justify-between px-4">
        <Link to="/" className="font-semibold tracking-tight">
          <span>Angeee</span>
          <span className="text-accent">Gram</span>
        </Link>

        {isAuthed ? (
          <div className="flex items-center gap-4">
            <Link to="/search" className="text-white/70 hover:text-white">
              Поиск
            </Link>
            <Link
              to="/u/$username"
              params={{ username: user!.username }}
              className="flex items-center gap-2"
            >
              <Avatar src={user?.avatarUrl} alt={user?.name} size={36} />
              <span className="text-sm text-white/80">{user?.name}</span>
            </Link>
            <Button variant="outline" onClick={() => logout()}>
              Выйти
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() =>
                login({ id: "1", username: "angeee", name: "Angeee Milli" })
              }
            >
              Быстрый вход (мок)
            </Button>
            <Button asChild>
              <Link to="/auth/login">Войти</Link>
            </Button>
          </div>
        )}
      </div>
      <div className="h-0.5 bg-accent/40 w-full" />
    </header>
  );
}
