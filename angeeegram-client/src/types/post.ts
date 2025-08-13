export type UserRef = { username: string; name: string; avatarUrl?: string };

export type Post = {
  id: string;
  author: UserRef;
  text: string;
  imageUrl?: string;
  likes: number;
  createdAt: string; // ISO
};
