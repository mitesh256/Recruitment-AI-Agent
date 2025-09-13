// // src/lib/resume.ts
// const getResumeApiUrl = () => {
//   const url = process.env.NEXT_PUBLIC_RESUME_API_URL;
//   if (!url) {
//     console.error('NEXT_PUBLIC_RESUME_API_URL is not defined');
//     return 'http://localhost:8002';
//   }
//   return url;
// };

// export const resumeService = {
//   async uploadResume(file: File, token: string): Promise<any> {
//     const formData = new FormData();
//     formData.append("file", file);

//     const response = await fetch(`${getResumeApiUrl()}/api/v1/resume/upload`, {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//       },
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error("Resume upload failed");
//     }

//     return response.json();
//   }
// };



// src/lib/resume.ts
const getResumeApiUrl = () => {
  const url = process.env.NEXT_PUBLIC_RESUME_API_URL;
  if (!url) {
    console.error('NEXT_PUBLIC_RESUME_API_URL is not defined');
    return 'http://localhost:8002';
  }
  return url;
};

export const resumeService = {
  async uploadResume(file: File, token: string): Promise<any> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${getResumeApiUrl()}/api/v1/resume/upload`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || "Resume upload failed");
    }

    return response.json();
  },

  async getResumeAnalysis(resumeId: string, token: string): Promise<any> {
    const response = await fetch(`${getResumeApiUrl()}/api/v1/resume/${resumeId}/analysis`, {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to get resume analysis");
    }

    return response.json();
  }
};
