import { Schema, model, Types } from "mongoose";

const postSchema = new Schema(
  {
    author: { type: Types.ObjectId, ref: "User", required: true, index: true },
    text: { type: String, maxlength: 2000 },
    imageUrl: String,
    likes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type PostDoc = {
  _id: string;
  author: { _id: string; username: string; name: string; avatarUrl?: string };
  text: string;
  imageUrl?: string;
  likes: number;
  createdAt: Date;
};

export const Post = model<PostDoc>("Post", postSchema);
