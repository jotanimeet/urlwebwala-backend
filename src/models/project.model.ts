
import mongoose, { Schema, Document } from "mongoose";

export interface IProject extends Document {
    title: string;
    slug: string;
    projectName: string;
    featuredImage: string;
    imageAlt: string;
    description: string;
    category: string;
    services: string[];
    location: string;
    status: "completed" | "in-progress" | "Draft" | "Planning" | "Deployed";
    socialLinks: {
        x?: string;
        facebook?: string;
        pinterest?: string;
        instagram?: string;
    };
    isFeatured: boolean;
}

const projectSchema = new Schema<IProject>(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        projectName: {
            type: String,
            required: true,
            trim: true,
        },

        featuredImage: {
            type: String,
            required: true,
        },

        imageAlt: {
            type: String,
            default: "",
        },

        description: {
            type: String,
            required: true,
        },

        category: {
            type: String,
            required: true,
            trim: true,
        },

        services: {
            type: [String],
            default: [],
        },

        location: {
            type: String,
            required: true,
            trim: true,
        },

        status: {
            type: String,
            enum: ["completed", "in-progress", "Draft", "Planning", "Deployed"],
            default: "in-progress",
        },

        socialLinks: {
            x: { type: String, default: "" },
            facebook: { type: String, default: "" },
            pinterest: { type: String, default: "" },
            instagram: { type: String, default: "" },
        },

        isFeatured: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const Project = mongoose.model<IProject>(
    "Project",
    projectSchema
);

export default Project;
