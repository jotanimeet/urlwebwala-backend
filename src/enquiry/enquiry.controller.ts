import { NextFunction, Request , Response } from "express";
import {
    createEnquiry,
    getallEnquiry,
    getEnquiryById,
    updateEnquiryStatus,
    deleteEnquiry
} from "./enquiry.service.ts";


// create enquiry
export const create = async(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    
    try {
        const enquiry = await createEnquiry(req.body)

        res.status(201).json({
            message : "enquiry Created Successfully",
            data : enquiry,
        });

    } catch (error) {
        console.error("Create enquiry error:", error);
        res.status(500).json({
            message : "Unable to create enquiry"
        })
    }
}

// get all inquiry
export const getAll = async (
    req: Request,
    res: Response,
): Promise<void> => {
    
    try {
        const blogs = await getallEnquiry()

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

// get enquiry by id
export const getById = async (
    req: Request,
    res: Response
): Promise<void> => {

    try{
        const enquiry = await getEnquiryById(req.params.id);

        if (!enquiry){
            res.status(404).json({
                message : "enquiry not found"
            });
            return;
        };

        res.status(200).json({
            message : "enquiry fetch successfully",
            data : enquiry
        });

    } catch (error){
        console.error("get enquiry error:", error);
        res.status(500).json({
            message : "Enable to fetch data"
        });
    }
}

// update status
export const update = async (
    req: Request,
    res: Response
): Promise<void> => {

    try{
        const enquiry = await updateEnquiryStatus(req.params.id , req.body);

        if (!enquiry){
            res.status(404).json({
                message : "enquiry not found"
            })
            return;
        };

        res.status(200).json({
            message : "enquiry updated successfully",
            data : enquiry
        })
    } catch (error) {
        console.error("Update enquiry error:", error);
        res.status(500).json({
            message : "Unable to Update enquiry",
        })
    }
}

// delete enquiry
export const remove = async (
    req: Request,
    res: Response
): Promise<void> => {
    
    try{
        const enquiry = await deleteEnquiry(req.params.id);

        if (!enquiry){
            res.status(404).json({
                message : "enquiry not found"
            });
            return;
        };

        res.status(200).json({
            message : "enquiry deleted successfully",
        });
        
    } catch (error) {
        console.error("Delete enquiry error:", error);
        res.status(500).json({
            message: "Unable to delete enquiry",
        });
    }
}