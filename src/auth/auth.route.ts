import { Router } from "express";
import { login } from "./auth.controller.ts";
import { validateLogin } from "./auth.validator.ts";

const router = Router();

router.post("/login", validateLogin, login);

export default router;