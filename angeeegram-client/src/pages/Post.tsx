import PostCard from "../widgets/PostCard";
import { useParams } from "@tanstack/react-router";
import { usePostsStore } from "../store/posts";

export default function PostPage() {
  const { postId } = useParams({ from: "/post/$postId" });
  const post = usePostsStore((s) => s.posts.find((p) => p.id === postId));
  const likePost = usePostsStore((s) => s.likePost);

  if (!post) return <div className="text-white/70">Пост не найден.</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <PostCard post={post} onLike={likePost} />
      <div className="mt-4 text-white/70">Комментарии (скоро)</div>
    </div>
  );
}
