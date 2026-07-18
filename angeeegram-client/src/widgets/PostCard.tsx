import Avatar from "./Avatar";
import { Card } from "../ui/Card";
import Button from "../ui/Button";
import { Link } from "@tanstack/react-router";
import type { Post } from "../types/post";

export default function PostCard({
  post,
  onLike,
}: {
  post: Post;
  onLike?: (id: string) => void;
}) {
  return (
    <Card className="p-4 transition hover:translate-y-[-1px] hover:shadow-[0_16px_40px_rgba(0,0,0,.45)]">
      <div className="flex gap-3">
        <Avatar src={post.author.avatarUrl} alt={post.author.name} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Link
              to="/u/$username"
              params={{ username: post.author.username }}
              className="font-medium hover:underline hover:text-accent"
            >
              {post.author.name}
            </Link>
            <span className="text-white/40">@{post.author.username}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/40 text-sm">
              {new Date(post.createdAt).toLocaleString()}
            </span>
          </div>

          <p className="mt-2 text-white/90 leading-relaxed">{post.text}</p>

          {post.imageUrl && (
            <img
              src={post.imageUrl}
              alt=""
              className="mt-3 rounded-2xl border border-white/10"
            />
          )}

          <div className="mt-3 flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              aria-label="like"
              onClick={() => onLike?.(post.id)}
            >
              ❤️ <span className="ml-1 text-white/70">{post.likes}</span>
            </Button>
            <Button variant="ghost" size="sm" aria-label="comment">
              💬
            </Button>
            <Button variant="ghost" size="sm" aria-label="share">
              ↗
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
