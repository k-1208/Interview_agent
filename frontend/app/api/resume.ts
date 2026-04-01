export const uploadResumeToBackend = async (file: File) => {
  const formData = new FormData();
  formData.append("resume", file);

  const response = await fetch(
    process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:4000/api/resume/upload",
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  const result = await response.json();
  return result.data || result;
};
