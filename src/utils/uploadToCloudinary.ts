import { v2 as cloudinary } from "cloudinary";
import type { UploadApiResponse } from "cloudinary";
import type { Express } from "express";

const cloudinaryConfigKeys = [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
] as const;

export class CloudinaryConfigurationError extends Error {}

const uploadToCloudinary = (
    file: Express.Multer.File
): Promise<UploadApiResponse> => {
    const [cloudName, apiKey, apiSecret] = cloudinaryConfigKeys.map(
        (key) => process.env[key]
    );

    if (!cloudName || !apiKey || !apiSecret) {
        throw new CloudinaryConfigurationError(
            `Cloudinary is not configured. Set ${cloudinaryConfigKeys.join(", ")}.`
        );
    }

    cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
        secure: true,
    });

    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "urlwebwala/client-logos",
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    reject(error);
                    return;
                }

                if (!result) {
                    reject(new Error("Cloudinary returned no upload result."));
                    return;
                }

                resolve(result);
            }
        );

        uploadStream.end(file.buffer);
    });
};

export default uploadToCloudinary;