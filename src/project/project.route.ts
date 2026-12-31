import { Router } from "express";
import {
    create,
    getAll,
    getById,
    update,
    remove,
} from "./project.controller.ts"

import {
    validateProject,
    validateProjectUpdate,
}from "./project.validator.ts"

const router = Router()

//CREATE PROJECT 

router.post ("/",validateProject,create)

//GET ALL PROJECT 
router.get("/",validateProject,getAll)

//GET PROJECT BY ID 
router.get("/:id",validateProject,getById)

//UPDATE PROJECT
router.put("/:id",validateProjectUpdate,update)

//DELETE PROJECT 
router.delete("/:id ",remove)

export default router;