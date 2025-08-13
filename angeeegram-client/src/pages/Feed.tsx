import { useState } from "react";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import PostCard from "../widgets/PostCard";
import { Card } from "../ui/Card";
import { usePostsStore } from "../store/posts";
import { useAuthStore } from "../store/auth";

export default function FeedPage() {
  const [text, setText] = useState("");
  const posts = usePostsStore((s) => s.posts);
  const addPost = usePostsStore((s) => s.addPost);
  const likePost = usePostsStore((s) => s.likePost);
  const { user, isAuthed } = useAuthStore();

  const handlePublish = () => {
    if (!text.trim() || !isAuthed || !user) return;
    addPost(text.trim(), {
      username: user.username,
      name: user.name,
      avatarUrl: user.avatarUrl,
    });
    setText("");
  };

  return (
    <div className="grid lg:grid-cols-[1fr,360px] gap-6">
      <div className="space-y-4">
        <Card className="p-4">
          <Textarea
            placeholder={isAuthed ? "Что нового?" : "Войдите, чтобы написать"}
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            disabled={!isAuthed}
          />
          <div className="mt-3 flex items-center justify-between">
            <div className="text-white/50 text-sm">Изображение (скоро)</div>
            <Button
              disabled={!text.trim() || !isAuthed}
              onClick={handlePublish}
            >
              Опубликовать
            </Button>
          </div>
        </Card>

        {posts.map((p) => (
          <PostCard key={p.id} post={p} onLike={likePost} />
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
