import { useState } from "react";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import PostCard from "../widgets/PostCard";
import { Card } from "../ui/Card";
import { useAuthStore } from "../store/auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createPost,
  fetchPosts,
  likePost as likeReq,
} from "../services/posts.api";
import type { Post } from "../types/post";

export default function FeedPage() {
  const [text, setText] = useState("");
  const { isAuthed } = useAuthStore();
  const qc = useQueryClient();

  const postsQ = useQuery<Post[]>({ queryKey: ["posts"], queryFn: fetchPosts });

  const createMut = useMutation({
    mutationFn: (payload: { text: string }) => createPost(payload),
    onMutate: async (vars) => {
      await qc.cancelQueries({ queryKey: ["posts"] });
      const prev = qc.getQueryData<Post[]>(["posts"]) || [];
      const optimistic: Post = {
        id: "optimistic-" + Date.now(),
        author: { username: "you", name: "Вы" },
        text: vars.text,
        likes: 0,
        createdAt: new Date().toISOString(),
      };
      qc.setQueryData<Post[]>(["posts"], [optimistic, ...prev]);
      setText("");
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(["posts"], ctx.prev);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const likeMut = useMutation({
    mutationFn: (id: string) => likeReq(id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ["posts"] });
      const prev = qc.getQueryData<Post[]>(["posts"]) || [];
      qc.setQueryData<Post[]>(
        ["posts"],
        prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
      );
      return { prev };
    },
    onError: (_e, _id, ctx) => {
      if (ctx?.prev) qc.setQueryData(["posts"], ctx.prev);
    },
    onSettled: (_d, _e, id) => {
      qc.invalidateQueries({ queryKey: ["posts"] });
      qc.invalidateQueries({ queryKey: ["post", id] });
    },
  });

  const handlePublish = () => {
    if (!text.trim() || !isAuthed) return;
    createMut.mutate({ text: text.trim() });
  };

  if (postsQ.isLoading) return <div className="text-white/70">Загрузка...</div>;
  if (postsQ.isError)
    return <div className="text-red-400">Ошибка загрузки ленты</div>;

  return (
    <div className="grid lg:grid-cols-[1fr,360px] gap-6">
      <div className="space-y-4">
        <Card className="p-4" variant="glass">
          <Textarea
            placeholder={isAuthed ? "Что нового?" : "Войдите, чтобы написать"}
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            disabled={!isAuthed || createMut.isPending}
          />
          <div className="mt-3 flex items-center justify-between">
            <div className="text-white/50 text-sm">Изображение (скоро)</div>
            <Button
              disabled={!text.trim() || !isAuthed || createMut.isPending}
              onClick={handlePublish}
            >
              {createMut.isPending ? "Публикую..." : "Опубликовать"}
            </Button>
          </div>
        </Card>

        {postsQ.data!.map((p) => (
          <PostCard key={p.id} post={p} onLike={(id) => likeMut.mutate(id)} />
        ))}
      </div>

      <aside className="space-y-4">
        <Card className="p-4">
          <h3 className="font-semibold mb-2">Кого читать</h3>
          <div className="space-y-3 text-white/80">
            {["heron", "tfest", "markul"].map((u) => (
              <div key={u} className="flex justify-between">
                <span>@{u}</span>
                <Button size="sm" variant="outline">
                  Подписаться
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </aside>
    </div>
  );
}
