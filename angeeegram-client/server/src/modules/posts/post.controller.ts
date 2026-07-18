import { Request, Response } from "express";
import { Post } from "./post.model";

import type { UserDoc } from "../users/user.model";
import { Types } from "mongoose";

type AuthorPick = Pick<UserDoc, "username" | "name" | "avatarUrl">;
type PostLean = {
  _id: Types.ObjectId;
  author: AuthorPick;
  text: string;
  imageUrl?: string;
  likes: number;
  createdAt: Date;
};

export async function list(_req: Request, res: Response) {
  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .populate<{ author: AuthorPick }>("author", "username name avatarUrl")
    .lean<PostLean[]>() // ⬅️ массив!
    .exec();

  res.json(
    posts.map((p) => ({
      id: p._id.toString(),
      author: {
        username: p.author.username,
        name: p.author.name,
        avatarUrl: p.author.avatarUrl ?? "",
      },
      text: p.text,
      imageUrl: p.imageUrl,
      likes: p.likes,
      createdAt: p.createdAt.toISOString(),
    }))
  );
}

export async function getOne(req: Request, res: Response) {
  const { id } = req.params;

  const p = await Post.findById(id)
    .populate<{ author: AuthorPick }>("author", "username name avatarUrl")
    .lean<PostLean | null>() // ⬅️ один документ или null
    .exec();

  if (!p) return res.status(404).json({ error: "Not found" });

  res.json({
    id: p._id.toString(),
    author: {
      username: p.author.username,
      name: p.author.name,
      avatarUrl: p.author.avatarUrl ?? "",
    },
    text: p.text,
    imageUrl: p.imageUrl,
    likes: p.likes,
    createdAt: p.createdAt.toISOString(),
  });
}
