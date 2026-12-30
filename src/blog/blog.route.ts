import {Router} from "express";
import {
    create,
    getAll,
    getById,
    update,
    remove
} from "./blog.controller.ts"
import { validateBlog } from "./blog.validator.ts";

const router = Router();

// CREATE BLOG
router.post("/", validateBlog, create);

// GET ALL BLOGS
router.get("/", getAll);

// GET BLOG BY ID
router.get("/:id", getById);

// UPDATE BLOG
router.put("/:id", update);

// DELETE BLOG
router.delete("/:id", remove);

export default router;

