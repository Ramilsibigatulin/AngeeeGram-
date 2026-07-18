export type Post = {
  id: string;
  author: { username: string; name: string; avatarUrl?: string };
  text: string;
  imageUrl?: string;
  likes: number;
  createdAt: string;
};
