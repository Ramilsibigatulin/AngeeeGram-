import { useMemo, useState } from "react";
import Input from "../ui/Input";
import { Card } from "../ui/Card";
import Avatar from "../widgets/Avatar";
import Button from "../ui/Button";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../services/posts.api";
import type { Post } from "../types/post";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const postsQ = useQuery<Post[]>({ queryKey: ["posts"], queryFn: fetchPosts });

  const users = useMemo(() => {
    const src = postsQ.data ?? [];
    const map = new Map<string, { username: string; name: string; avatarUrl?: string }>();
    src.forEach((p) => map.set(p.author.username, p.author));
    return Array.from(map.values());
  }, [postsQ.data]);

  if (postsQ.isLoading) return <div className="text-white/70">Загрузка...</div>;
  if (postsQ.isError)   return <div className="text-red-400">Ошибка загрузки</div>;

  const query = q.trim().toLowerCase();
  const filtered = users.filter(
    (u) => u.username.toLowerCase().includes(query) || u.name.toLowerCase().includes(query)
  );

  return (
    <div className="space-y-4">
      <Input
        placeholder="Поиск пользователей"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <Card className="p-4 space-y-3">
        {filtered.map((u) => (
          <div key={u.username} className="flex items-center justify-between">
            <Link
              to="/u/$username"
              params={{ username: u.username }}
              className="flex items-center gap-3"
            >
              <Avatar alt={u.name} src={u.avatarUrl} />
              <div>
                <div className="font-medium">{u.name}</div>
                <div className="text-white/50">@{u.username}</div>
              </div>
            </Link>
            <Button size="sm" variant="outline">Подписаться</Button>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-white/60">Никого не найдено.</div>}
      </Card>
    </div>
  );
}
