import { Request, Response } from "express";

import {
    createProject,
    getAllProject,
    getProjectById,
    updateProject,
    deleteProject,

} from "./project.service.ts"

//  CREATE PROJECT

export const create = async (
    req:Request,
    res:Response,
)=>{
    try{
        const project = await createProject(req.body)

        return res.status(201).json({
            message : "Project created successfully",
            data : project,
        })
    }
     catch (error: any) {
        console.error("Create project error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Project with this slug already exists",
            });
        }

        return  res.status(500).json({
            message:"Unable to create project"
        })
    }
} 

//  GET ALL PROJECTS 
export const getAll = async (req:Request,res:Response)=>{
    try{
        const projects = await getAllProject()

        return res.status(200).json({
            message : "Projects fetched successfully",
            data:projects,
        })
    }catch(error){
        console.log("Get project error:",error)

        return res.status(500).json({
            message:"Unable to fetch project Successfully"
        })
    }
}

//GET PROJECT BY ID 

export const getById = async(
    req : Request,
    res : Response
) =>{
    try{
        const project = await getProjectById(req.params.id)

        if(!project){
            return res.status(404).json({
                message : "Project not found "
            })
        }
        return res.status(200).json({
            message : "Project fetched Successfully",
            data : project

        })
    }catch(error){
        console.log("Get project error:",error)
        

        return res.status(500).json({
            message:"Unable to fetch projet "
        })
    }
}

// UPDATE PROJECT 

export const update = async(
    req : Request,
    res : Response
)=>{
    try {
        const project = await updateProject(
            req.params.id,
            req.body
        )

        if(!project){
            return res.status(404).json({
                message : "Project not found"
            })
        }
        return res.status(200).json({
            message: "Project Updated Successfully" ,
            data : project,  
        })
    }catch(error : any){
        console.log("Update project error : ",error)

        if(error.code === 11000){
            return res.status(409).json({
                message : "Project with this already exists"
            })
        }

        return res.status(500).json({
            message:"Unable to create project"
        })
    }
}

export const remove = async(
    req : Request,
    res : Response,
)=>{
    try{
        const project = await deleteProject(req.params.id)

        if(!project){
            return res.status(404).json({
                message : "Project not found"
            })
        }

        return res.status(200).json({
            message : "Project deleted Successfully"
        })
    }catch(error){
       console.log("Delete Project error",error) 

       return res.status(500).json({
        message : "unable to delete project",
       })
    }
}