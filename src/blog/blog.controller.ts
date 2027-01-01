import type { Request , Response } from "express";
import {
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog
} from "./blog.service.ts";
import Blog from "../models/blog.model.ts";
import { request } from "node:http";

// create Blog

export const create = async (
    req: Request,
    res: Response
): Promise<void> => {
    
    try {

        const blog = await createBlog(req.body);

        res.status(201).json({
            message : "Blog Created Successfully",
            data : blog,
        });

    } catch (error) {
        console.error("Create blog error:", error);
        res.status(500).json({
            message : "Unable to create blog"
        })
    }
}

// get all blogs
export const getAll = async (
    req: Request,
    res: Response,
): Promise<void> => {
    
    try {
        const blogs = await getAllBlogs()

        res.status(210).json({
            message : "BLog fetched Successfully",
            data: blogs,
        })
    } catch (error) {
        console.error("get blog error:", error);
        res.status(500).json({
            message : "Unable to fetch blog"
        });
    }
}

// get blog by id
export const getById = async (
    req: Request,
    res: Response
): Promise<void> => {

    try{
        const blog = await getBlogById(req.params.id);

        if (!blog){
            res.status(404).json({
                message : "Blog not found"
            });
            return;
        }; 

        res.status(200).json({
            message : "blog fetch successfully",
            data : blog
        });

    } catch (error){
        console.error("get blog error:", error);
        res.status(500).json({
            message : "Enable to fetch data"
        });
    }
}

// update blog
export const update = async (
    req: Request,
    res: Response
): Promise<void> => {

    try{
        const blog = await updateBlog(req.params.id , req.body);

        if (!blog){
            res.status(404).json({
                message : "blog not found"
            })
            return;
        };

        res.status(200).json({
            message : "Blog updated successfully",
            data : blog
        })
    } catch (error) {
        console.error("Update blog error:", error);
        res.status(500).json({
            message : "Unable to Update blog",
        })
    }
}

// delete blog
export const remove = async (
    req: Request,
    res: Response
): Promise<void> => {
    
    try{
        const blog = await deleteBlog(req.params.id);

        if (!blog){
            res.status(404).json({
                message : "Blog not found"
            });
            return;
        };

        res.status(200).json({
            message : "Blog deleted successfully",
        });
        
    } catch (error) {
        console.error("Delete blog error:", error);
        res.status(500).json({
            message: "Unable to delete blog",
        });
    }
}