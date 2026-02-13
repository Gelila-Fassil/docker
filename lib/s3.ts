// lib/s3.ts
import { S3Client } from "@aws-sdk/client-s3";

export const s3Client = new S3Client({
    // Use environment variables for flexibility!
    endpoint: process.env.MINIO_ENDPOINT || "http://minio:9000",
    region: "us-east-1",
    credentials: {
        accessKeyId: process.env.MINIO_ACCESS_KEY || "admin",
        secretAccessKey: process.env.MINIO_SECRET_KEY || "password123",
    },
    forcePathStyle: true,
});