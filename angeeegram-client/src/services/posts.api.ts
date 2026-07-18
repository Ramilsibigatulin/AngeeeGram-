import { api } from "../lib/api";
import type { Post } from "../types/post";

export type PostInput = { text: string; imageUrl?: string };

export async function fetchPosts(): Promise<Post[]> {
  const r = await api.get("/posts");
  return r.data;
}

export async function fetchPost(id: string): Promise<Post> {
  const r = await api.get(`/posts/${id}`);
  return r.data;
}

export async function createPost(input: PostInput): Promise<Post> {
  const r = await api.post("/posts", input);
  return r.data;
}

export async function likePost(
  id: string
): Promise<{ id: string; likes: number }> {
  const r = await api.post(`/posts/${id}/like`);
  return r.data;
}
