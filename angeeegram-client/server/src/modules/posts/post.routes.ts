import { Router } from "express";
import { create, like, list, getOne } from "./post.controller";
import { requireAuth } from "../../middlewares/auth";

export const router = Router();

// На всякий случай: проверка, что функции действительно функции
if (typeof requireAuth !== "function") {
  throw new Error(
    "requireAuth is not a function (check middlewares/auth.ts export)."
  );
}
for (const [name, fn] of Object.entries({ list, getOne, create, like })) {
  if (typeof fn !== "function") {
    throw new Error(
      `Controller '${name}' is not a function (check post.controller.ts exports).`
    );
  }
}

router.get("/", list);
router.get("/:id", getOne);
router.post("/", requireAuth, create);
router.post("/:id/like", requireAuth, like);
