import { useMemo } from "react";
import Avatar from "../widgets/Avatar";
import Button from "../ui/Button";
import PostCard from "../widgets/PostCard";
import { useParams } from "@tanstack/react-router";
import { usePostsStore } from "../store/posts";

export default function ProfilePage() {
  const { username } = useParams({ from: "/u/$username" });

  // 1) один селектор из zustand (стабильная ссылка на массив)
  const posts = usePostsStore((s) => s.posts);
  const likePost = usePostsStore((s) => s.likePost);

  // 2) мемо-фильтрация по юзеру
  const userPosts = useMemo(
    () => posts.filter((p) => p.author.username === username),
    [posts, username]
  );

  const name = userPosts[0]?.author.name ?? username;
  const avatarUrl = userPosts[0]?.author.avatarUrl ?? "";

  const user = {
    username,
    name,
    bio: "био скоро",
    avatarUrl,
    followers: 1024,
    following: 87,
  };

  return (
    <div className="space-y-6">
      <div className="relative h-48 rounded-3xl bg-gradient-to-r from-soft to-card border border-white/10">
        <div className="absolute -bottom-8 left-6">
          <Avatar size={96} alt={user.name} src={user.avatarUrl} />
        </div>
      </div>

      <div className="pl-6 mt-10">
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <div className="text-white/60">@{user.username}</div>
        <p className="mt-3 text-white/80">{user.bio}</p>
        <div className="mt-3 text-white/70 text-sm">
          <b className="text-white">{user.followers}</b> подписчиков ·{" "}
          <b className="text-white">{user.following}</b> подписки
        </div>
        <div className="mt-4 flex gap-2">
          <Button>Подписаться</Button>
          <Button variant="outline">Сообщение</Button>
        </div>
      </div>

      <div className="space-y-4">
        {userPosts.map((p) => (
          <PostCard key={p.id} post={p} onLike={likePost} />
        ))}
        {userPosts.length === 0 && (
          <div className="text-white/60">Постов пока нет.</div>
        )}
      </div>
    </div>
  );
}
