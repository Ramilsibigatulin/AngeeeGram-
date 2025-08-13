import { Request, Response } from "express";
import { z } from "zod";
import { Post } from "./post.model";
import { User } from "../users/user.model";

export async function list(req: Request, res: Response) {
  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .populate("author", "username name avatarUrl");
  res.json(
    posts.map((p) => ({
      id: p._id,
      author: {
        username: (p.author as any).username,
        name: (p.author as any).name,
        avatarUrl: (p.author as any).avatarUrl || "",
      },
      text: p.text,
      imageUrl: p.imageUrl,
      likes: p.likes,
      createdAt: p.createdAt.toISOString(),
    }))
  );
}

const createSchema = z.object({
  text: z.string().min(1).max(2000),
  imageUrl: z.string().url().optional(),
});

export async function create(
  req: Request & { userId?: string },
  res: Response
) {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ error: "Unauthorized" });

  const post = await Post.create({
    author: user._id,
    text: parsed.data.text,
    imageUrl: parsed.data.imageUrl,
  });

  res.status(201).json({
    id: post._id,
    author: {
      username: user.username,
      name: user.name,
      avatarUrl: user.avatarUrl ?? "",
    },
    text: post.text,
    imageUrl: post.imageUrl,
    likes: post.likes,
    createdAt: post.createdAt.toISOString(),
  });
}

export async function like(req: Request & { userId?: string }, res: Response) {
  const { id } = req.params;
  const updated = await Post.findByIdAndUpdate(
    id,
    { $inc: { likes: 1 } },
    { new: true }
  );
  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json({ id: updated._id, likes: updated.likes });
}
