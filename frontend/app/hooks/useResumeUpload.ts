import { useState } from "react";
import { uploadResumeToBackend } from "../api/resume";

interface UseResumeUploadOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
}

export const useResumeUpload = (options?: UseResumeUploadOptions) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string>("");

  const uploadResume = async (file: File) => {
    if (!file) {
      const errorMsg = "Please select a file";
      setError(errorMsg);
      options?.onError?.(errorMsg);
      return;
    }

    setIsUploading(true);
    setError("");

    try {
      const data = await uploadResumeToBackend(file);
      options?.onSuccess?.(data);
      return data;
    } catch (err) {
      const errorMsg = "Failed to upload resume. Please try again.";
      setError(errorMsg);
      options?.onError?.(errorMsg);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  return {
    uploadResume,
    isUploading,
    error,
    setError,
  };
};
