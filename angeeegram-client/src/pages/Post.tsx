import PostCard from "../widgets/PostCard";
import { useParams } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPost, likePost } from "../services/posts.api";
import type { Post } from "../types/post";

export default function PostPage() {
  const { postId } = useParams({ from: "/protected/post/$postId" });
  const qc = useQueryClient();

  const postQ = useQuery<Post>({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
    initialData: () => {
      const list = qc.getQueryData<Post[]>(["posts"]);
      return list?.find((p) => p.id === postId);
    },
  });

  const likeMut = useMutation({
    mutationFn: (id: string) => likePost(id),
    onMutate: async (id) => {
      await Promise.all([
        qc.cancelQueries({ queryKey: ["post", id] }),
        qc.cancelQueries({ queryKey: ["posts"] }),
      ]);
      const prevPost = qc.getQueryData<Post>(["post", id]);
      const prevList = qc.getQueryData<Post[]>(["posts"]) || [];
      if (prevPost)
        qc.setQueryData<Post>(["post", id], {
          ...prevPost,
          likes: prevPost.likes + 1,
        });
      qc.setQueryData<Post[]>(
        ["posts"],
        prevList.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
      );
      return { prevPost, prevList };
    },
    onError: (_e, id, ctx) => {
      if (ctx?.prevPost) qc.setQueryData(["post", id], ctx.prevPost);
      if (ctx?.prevList) qc.setQueryData(["posts"], ctx.prevList);
    },
    onSettled: (_d, _e, id) => {
      qc.invalidateQueries({ queryKey: ["post", id] });
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  if (postQ.isLoading) return <div className="text-white/70">Загрузка...</div>;
  if (postQ.isError || !postQ.data)
    return <div className="text-red-400">Пост не найден</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <PostCard post={postQ.data} onLike={(id) => likeMut.mutate(id)} />
      <div className="mt-4 text-white/70">Комментарии (скоро)</div>
    </div>
  );
}
