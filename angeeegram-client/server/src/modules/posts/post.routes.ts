import { Router } from "express";
import { create, like, list } from "./post.controller";
import { requireAuth } from "../../middlewares/auth";

export const router = Router();

router.get("/", list);
router.post("/", requireAuth, create);
router.post("/:id/like", requireAuth, like);
