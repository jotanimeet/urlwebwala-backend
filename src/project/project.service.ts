import Project from "../models/project.model.ts";
import type { IProject } from "../models/project.model.ts"


const generateSlug = (title: string): string => {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replaceAll(/^-|-$/g, "")
};

//CREATE PROJECT
export const createProject = async (projectData : Partial<IProject>)=>{
    const slug = projectData.slug || generateSlug(projectData.title!)

    const project = await Project.create({
        ...projectData,
        slug,
    })

    return project ; 
} 

//GET ALL PROJECT 
export const getAllProject = async () => {
    const projects = await Project.find().sort({createdAt : -1})

    return projects;
}

//GET PROJECT BY ID 

export const getProjectById = async (id:string)=> {
    const project = await Project.findById(id)
    return project;
}

//UPDATE PROJECT 
export const  updateProject = async (
    id : string,
    updateData : Partial<IProject>
) => {
    if ( updateData.title && updateData.slug){
        updateData.slug = generateSlug(updateData.title)
    }
    const project = await Project.findByIdAndUpdate(
        id,
        updateData,
        {
            new: true,
            runValidators : true,
        }
    )
    return project;
}

//DELETE PROJECT    

export const  deleteProject = async (id:string) => {
    const project = await Project.findByIdAndDelete(id)

    return project;
}