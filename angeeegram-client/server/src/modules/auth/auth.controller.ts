import { Request, Response } from "express";
import { z } from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../users/user.model";
import { env } from "../../config/env";

const registerSchema = z.object({
  username: z
    .string()
    .min(3)
    .regex(/^[a-z0-9_]+$/i),
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
});

export async function register(req: Request, res: Response) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const { username, email, password, name } = parsed.data;

  const exists = await User.findOne({
    $or: [{ email }, { username: username.toLowerCase() }],
  });
  if (exists) return res.status(409).json({ error: "User already exists" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    username: username.toLowerCase(),
    email,
    passwordHash,
    name,
  });

  const token = jwt.sign({ sub: user._id }, env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res.json({
    token,
    user: {
      id: user._id,
      username: user.username,
      name: user.name,
      avatarUrl: user.avatarUrl ?? "",
    },
  });
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const { email, password } = parsed.data;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ sub: user._id }, env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res.json({
    token,
    user: {
      id: user._id,
      username: user.username,
      name: user.name,
      avatarUrl: user.avatarUrl ?? "",
    },
  });
}

export async function me(req: Request & { userId?: string }, res: Response) {
  const uid = req.userId;
  if (!uid) return res.status(401).json({ error: "Unauthorized" });
  const user = await User.findById(uid);
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json({
    id: user._id,
    username: user.username,
    name: user.name,
    avatarUrl: user.avatarUrl ?? "",
  });
}
