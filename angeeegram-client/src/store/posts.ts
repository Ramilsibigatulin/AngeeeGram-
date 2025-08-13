import { create } from "zustand";
import type { Post } from "../types/post";

type PostsState = {
  posts: Post[];
  addPost: (text: string, author: Post["author"]) => void;
  likePost: (id: string) => void;
};

const initialPosts: Post[] = [
  {
    id: "p1",
    author: { username: "angeee", name: "Angeee Milli" },
    text: "Мой путь — это бензин и мечта. Запускаем AngeeeGram.",
    imageUrl:
      "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=1400&auto=format&fit=crop",
    likes: 42,
    createdAt: new Date().toISOString(),
  },
  {
    id: "p2",
    author: { username: "liz", name: "Elizabeth" },
    text: "Красный свет — не тормоз, а приглашение.",
    likes: 13,
    createdAt: new Date().toISOString(),
  },
  {
    id: "p3",
    author: { username: "mark", name: "Mark" },
    text: "Какой сегодня свет? — Фиолетовый.",
    likes: 5,
    createdAt: new Date().toISOString(),
  },
];

export const usePostsStore = create<PostsState>((set) => ({
  posts: initialPosts,
  addPost: (text, author) =>
    set((s) => ({
      posts: [
        {
          id: crypto.randomUUID(),
          author,
          text,
          createdAt: new Date().toISOString(),
          likes: 0,
        },
        ...s.posts,
      ],
    })),
  likePost: (id) =>
    set((s) => ({
      posts: s.posts.map((p) =>
        p.id === id ? { ...p, likes: p.likes + 1 } : p
      ),
    })),
}));
