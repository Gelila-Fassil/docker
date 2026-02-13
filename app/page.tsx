"use client";

import { useState } from "react";
import { uploadToMinio } from "./actions";

export default function Home() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(formData: FormData) {
    const result = await uploadToMinio(formData);
    if (result.success) {
      setMessage(result.message || "Success");
      setError("");
    } else {
      setError(result.error || "Error");
      setMessage("");
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-white dark:bg-black">
      <h1 className="text-4xl font-bold mb-8 text-black dark:text-white">Upload to S3/MinIO</h1>
      <form action={handleSubmit} className="flex flex-col gap-4 w-full max-w-xs">
        <input
          type="file"
          name="file"
          className="border border-gray-300 p-2 rounded text-black dark:text-white dark:bg-zinc-900"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Upload
        </button>
      </form>
      {message && <p className="text-green-600 mt-4 font-medium">{message}</p>}
      {error && <p className="text-red-600 mt-4 font-medium">{error}</p>}
    </main>
  );
}