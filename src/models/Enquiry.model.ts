
import mongoose, { Schema, Document } from "mongoose";

export interface IEnquiry extends Document {
    name: string;
    email: string;
    subject: string;
    phone: string;
    message: string;
    status: "new" | "contacted" | "inprogress" | "closed";
}

const enquirySchema = new Schema<IEnquiry>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },

        subject: {
            type: String,
            required: true,
            trim: true,
        },

        phone: {
            type: String,
            required: true, 
            trim: true,
        },

        message: {
            type: String,
            required: true,
            trim: true,
        },

        status: {
            type: String,
            enum: ["new", "contacted", "inprogress", "closed"],
            default: "new",
        },
    },
    {
        timestamps: true,
    }
);

const Enquiry = mongoose.model<IEnquiry>(
    "Enquiry",
    enquirySchema
);

export default Enquiry;
