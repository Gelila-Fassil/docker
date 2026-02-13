// app/actions.ts
"use server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3Client } from "@/lib/s3";

export async function uploadToMinio(formData: FormData) {
    const file = formData.get("file") as File;
    if (!file) return { error: "No file provided" };

    const buffer = Buffer.from(await file.arrayBuffer());

    try {
        const command = new PutObjectCommand({
            Bucket: "my-upload",
            Key: `${Date.now()}-${file.name}`,
            Body: buffer,
            ContentType: file.type,
        });

        await s3Client.send(command);
        return { success: true, message: "File uploaded to MinIO!" };
    } catch (err) {
        console.error("MinIO Error:", err);
        return { success: false, error: "Upload failed" };
    }
}