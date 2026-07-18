import { useMemo } from "react";
import Avatar from "../widgets/Avatar";
import Button from "../ui/Button";
import PostCard from "../widgets/PostCard";
import { useParams } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPosts, likePost } from "../services/posts.api";
import type { Post } from "../types/post";
import { Card } from "../ui/Card";

export default function ProfilePage() {
  const { username } = useParams({ from: "/protected/u/$username" });

  const qc = useQueryClient();

  const postsQ = useQuery<Post[]>({ queryKey: ["posts"], queryFn: fetchPosts });

  const userPosts = useMemo(() => {
    const list = postsQ.data ?? [];
    return list.filter((p) => p.author.username === username);
  }, [postsQ.data, username]);

  const likeMut = useMutation({
    mutationFn: (id: string) => likePost(id),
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

  if (postsQ.isLoading) return <div className="text-white/70">Загрузка...</div>;
  if (postsQ.isError)
    return <div className="text-red-400">Ошибка загрузки</div>;

  const displayName = userPosts[0]?.author.name ?? username;
  const avatarUrl = userPosts[0]?.author.avatarUrl ?? "";

  return (
    <div className="space-y-6">
      <div className="relative h-48 rounded-3xl border border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(800px_300px_at_20%_-20%,color-mix(in_srgb,var(--color-accent)_25%,transparent),transparent),radial-gradient(800px_300px_at_90%_120%,color-mix(in_srgb,var(--color-accent-2)_22%,transparent),transparent)]" />
        <div className="absolute -bottom-8 left-6">
          <Avatar size={96} alt={displayName} src={avatarUrl} />
        </div>
      </div>

      <div className="pl-6 mt-10">
        <h1
          className="text-2xl font-bold"
          style={{ fontFamily: "var(--font-brand)" }}
        >
          {displayName}
        </h1>
        <div className="text-white/60">@{username}</div>

        <div className="mt-4 flex gap-2">
          <Button>Подписаться</Button>
          <Button variant="outline">Сообщение</Button>
        </div>
      </div>

      <div className="space-y-4">
        {userPosts.map((p) => (
          <PostCard key={p.id} post={p} onLike={(id) => likeMut.mutate(id)} />
        ))}
        {userPosts.length === 0 && (
          <Card className="p-4 subtle">Постов пока нет.</Card>
        )}
      </div>
    </div>
  );
}
