import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true },
    avatarUrl: String,
    bio: String,
  },
  { timestamps: true }
);

export type UserDoc = {
  _id: string;
  username: string;
  email: string;
  passwordHash: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
};

export const User = model<UserDoc>("User", userSchema);
