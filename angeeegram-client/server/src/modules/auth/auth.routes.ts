import { Router } from "express";
import { login, me, register } from "./auth.controller";
import { requireAuth } from "../../middlewares/auth";

export const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", requireAuth, me);
