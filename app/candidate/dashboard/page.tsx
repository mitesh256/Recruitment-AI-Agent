// 'use client'

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Brain, FileText, TrendingUp, User, Upload, LogOut, Settings, X } from "lucide-react";
// import { useAuthContext } from "@/contexts/AuthContext";

// interface CandidateProfile {
//   id: string;
//   user_id: string;
//   full_name: string | null;
//   phone: string | null;
//   location: string | null;
//   experience_years: number;
//   skills: string | null;
//   resume_url: string | null;
//   linkedin_url: string | null;
//   profile_completed: boolean;
//   ai_score: number;
//   created_at: string;
// }

// interface ResumeUploadResponse {
//   message: string;
//   resume_id: string;
//   data: {
//     filename: string;
//     quality_score: number;
//     ai_score: number;
//     skills: string[];
//     experience_years: number;
//     strengths: string[];
//     recommendations: string[];
//     personalized_feedback: string;
//   };
// }

// export default function CandidateDashboard() {
//   const router = useRouter();
//   const { isAuthenticated, user, loading, logout, getToken } = useAuthContext();
//   const [profile, setProfile] = useState<CandidateProfile | null>(null);
//   const [isUploading, setIsUploading] = useState(false);
//   const [uploadError, setUploadError] = useState<string | null>(null);
//   const [uploadSuccess, setUploadSuccess] = useState<ResumeUploadResponse | null>(null);
//   const [profileLoading, setProfileLoading] = useState(true);

//   useEffect(() => {
//     if (!loading && !isAuthenticated) {
//       router.push('/login');
//     }
//   }, [isAuthenticated, loading, router]);

//   // Fetch candidate profile data
//   useEffect(() => {
//     const fetchProfile = async () => {
//       if (!isAuthenticated || !user || user.role !== 'candidate') return;

//       try {
//         const token = getToken();
//         const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidate/profile`, {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         });

//         if (response.ok) {
//           const profileData = await response.json();
//           setProfile(profileData);
//         } else {
//           console.error('Failed to fetch profile');
//         }
//       } catch (error) {
//         console.error('Error fetching profile:', error);
//       } finally {
//         setProfileLoading(false);
//       }
//     };

//     if (isAuthenticated && user) {
//       fetchProfile();
//     }
//   }, [isAuthenticated, user, getToken]);

//   const handleResumeUpload = async (file: File) => {
//     setIsUploading(true);
//     setUploadError(null);
//     setUploadSuccess(null);

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const token = getToken();
//       const response = await fetch(`${process.env.NEXT_PUBLIC_RESUME_API_URL}/api/v1/resume/upload`, {
//         method: "POST",
//         headers: {
//           "Authorization": `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       if (response.ok) {
//         const data: ResumeUploadResponse = await response.json();
//         setUploadSuccess(data);
        
//         // Refresh profile data to get updated scores
//         await refreshProfile();
//       } else {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || `Upload failed with status: ${response.status}`);
//       }
//     } catch (error) {
//       console.error("Upload failed:", error);
//       setUploadError(error instanceof Error ? error.message : "Upload failed");
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const refreshProfile = async () => {
//     try {
//       const token = getToken();
//       const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidate/profile`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.ok) {
//         const profileData = await response.json();
//         setProfile(profileData);
//       }
//     } catch (error) {
//       console.error('Error refreshing profile:', error);
//     }
//   };

//   if (loading || profileLoading) {
//     return (
//       <div className="min-h-screen bg-slate-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading your dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!isAuthenticated || !user) {
//     return null;
//   }

//   // Get skills array from profile
//   const skillsArray = profile?.skills ? profile.skills.split(', ').filter(skill => skill.trim()) : [];

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <header className="bg-white border-b border-slate-200">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Brain className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-slate-900">RecruitAI</h1>
//                 <p className="text-sm text-slate-600">Candidate Dashboard</p>
//               </div>
//             </div>

//             <div className="flex items-center space-x-4">
//               <div className="text-right">
//                 <p className="text-sm font-medium text-slate-900">
//                   {profile?.full_name || user.email}
//                 </p>
//                 <p className="text-xs text-slate-500 capitalize">{user.role}</p>
//               </div>
              
//               <div className="flex items-center space-x-2">
//                 <Button variant="outline" size="sm">
//                   <Settings className="w-4 h-4" />
//                 </Button>
//                 <Button variant="outline" size="sm" onClick={logout}>
//                   <LogOut className="w-4 h-4" />
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto p-6">
//         <div className="mb-8">
//           <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back!</h2>
//           <p className="text-slate-600">Track your job search progress and AI-powered insights.</p>
//         </div>

//         {/* Success/Error Messages */}
//         {uploadSuccess && (
//           <Card className="mb-6 border-green-200 bg-green-50">
//             <CardContent className="pt-6">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <h3 className="font-semibold text-green-800 mb-2">Resume Uploaded Successfully! 🎉</h3>
//                   <div className="space-y-1 text-green-700">
//                     <p>AI Score: <span className="font-bold">{uploadSuccess.data.ai_score}/100</span></p>
//                     <p>Quality Score: <span className="font-bold">{uploadSuccess.data.quality_score}%</span></p>
//                     <p>Experience: <span className="font-bold">{uploadSuccess.data.experience_years} years</span></p>
//                     <p>Skills Found: <span className="font-bold">{uploadSuccess.data.skills.length}</span></p>
//                   </div>
//                 </div>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   onClick={() => setUploadSuccess(null)}
//                   className="text-green-600 hover:text-green-800"
//                 >
//                   <X className="w-4 h-4" />
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {uploadError && (
//           <Card className="mb-6 border-red-200 bg-red-50">
//             <CardContent className="pt-6">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <h3 className="font-semibold text-red-800 mb-2">Upload Failed</h3>
//                   <p className="text-red-700">{uploadError}</p>
//                 </div>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   onClick={() => setUploadError(null)}
//                   className="text-red-600 hover:text-red-800"
//                 >
//                   <X className="w-4 h-4" />
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* Stats Cards with Real Data */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">AI Resume Score</CardTitle>
//               <FileText className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className={`text-2xl font-bold ${
//                 (profile?.ai_score ?? 0) > 0 
//                   ? (profile?.ai_score ?? 0) >= 80 
//                     ? 'text-green-600' 
//                     : (profile?.ai_score ?? 0) >= 60 
//                       ? 'text-yellow-600' 
//                       : 'text-orange-600'
//                   : 'text-gray-600'
//               }`}>
//                 {profile?.ai_score || 0}/100
//               </div>
//               <p className="text-xs text-muted-foreground">
//                 {(profile?.ai_score ?? 0) > 0 ? 'Based on AI analysis' : 'Upload resume to get score'}
//               </p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Profile Status</CardTitle>
//               <User className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className={`text-2xl font-bold ${
//                 profile?.profile_completed ? 'text-green-600' : 'text-blue-600'
//               }`}>
//                 {profile?.profile_completed ? 'Complete' : 'Incomplete'}
//               </div>
//               <p className="text-xs text-muted-foreground">
//                 {profile?.profile_completed 
//                   ? 'Profile is ready for matching' 
//                   : 'Complete your profile for better matches'
//                 }
//               </p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Experience</CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-purple-600">
//                 {profile?.experience_years || 0}
//               </div>
//               <p className="text-xs text-muted-foreground">Years of experience</p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Skills Section */}
//         {skillsArray.length > 0 && (
//           <Card className="mt-6">
//             <CardHeader>
//               <CardTitle className="flex items-center">
//                 <Brain className="w-5 h-5 mr-2" />
//                 Your Skills
//               </CardTitle>
//               <CardDescription>Skills identified from your resume</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="flex flex-wrap gap-2">
//                 {skillsArray.map((skill, index) => (
//                   <span
//                     key={index}
//                     className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
//                   >
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* Resume Upload Section */}
//         <Card className="mt-6">
//           <CardHeader>
//             <CardTitle className="flex items-center">
//               <Upload className="w-5 h-5 mr-2" />
//               {profile?.resume_url ? 'Update Resume' : 'Upload Resume'}
//             </CardTitle>
//             <CardDescription>
//               {profile?.resume_url 
//                 ? 'Upload a new resume to update your profile and AI score'
//                 : 'Upload your resume to unlock AI-powered insights and get scored'
//               }
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               <input
//                 type="file"
//                 accept=".pdf"
//                 onChange={(e) => {
//                   const file = e.target.files?.[0];
//                   if (file) {
//                     handleResumeUpload(file);
//                   }
//                 }}
//                 className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100 disabled:opacity-50"
//                 disabled={isUploading}
//               />
              
//               {isUploading && (
//                 <div className="flex items-center space-x-2">
//                   <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
//                   <p className="text-slate-600">Processing your resume...</p>
//                 </div>
//               )}

//               {!profile?.resume_url && !isUploading && (
//                 <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
//                   <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
//                   <p className="text-slate-600 mb-4">
//                     Upload your resume to get personalized AI insights and recommendations
//                   </p>
//                   <p className="text-sm text-slate-500">
//                     Supported format: PDF (Max 10MB)
//                   </p>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* AI Feedback Section */}
//         {uploadSuccess?.data.personalized_feedback && (
//           <Card className="mt-6">
//             <CardHeader>
//               <CardTitle className="flex items-center">
//                 <Brain className="w-5 h-5 mr-2" />
//                 AI-Powered Feedback
//               </CardTitle>
//               <CardDescription>Personalized recommendations for your career</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 <div>
//                   <h4 className="font-medium text-slate-900 mb-2">Personalized Feedback</h4>
//                   <p className="text-slate-700 leading-relaxed">
//                     {uploadSuccess.data.personalized_feedback}
//                   </p>
//                 </div>
                
//                 {uploadSuccess.data.recommendations.length > 0 && (
//                   <div>
//                     <h4 className="font-medium text-slate-900 mb-2">Key Recommendations</h4>
//                     <ul className="space-y-1">
//                       {uploadSuccess.data.recommendations.map((rec, index) => (
//                         <li key={index} className="text-slate-700 flex items-start">
//                           <span className="text-purple-600 mr-2">•</span>
//                           {rec}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}
                
//                 {uploadSuccess.data.strengths.length > 0 && (
//                   <div>
//                     <h4 className="font-medium text-slate-900 mb-2">Your Strengths</h4>
//                     <div className="flex flex-wrap gap-2">
//                       {uploadSuccess.data.strengths.map((strength, index) => (
//                         <span
//                           key={index}
//                           className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
//                         >
//                           {strength}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </CardContent>
//           </Card>
//         )}
//       </main>
//     </div>
//   );
// }





'use client'

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, FileText, TrendingUp, User, Upload, LogOut, Settings, X, History, Download, Eye } from "lucide-react";

interface CandidateProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  phone: string | null;
  location: string | null;
  experience_years: number;
  skills: string | null;
  resume_url: string | null;
  linkedin_url: string | null;
  profile_completed: boolean;
  ai_score: number;
  created_at: string;
}

interface ResumeHistory {
  id: string;
  filename: string;
  file_size: number;
  upload_date: string;
  ai_analysis: {
    score: number;
    parsed_data: {
      skills: string[];
      experience_years: number;
      strengths: string[];
      recommendations: string[];
    };
  } | null;
}

interface ResumeUploadResponse {
  message: string;
  resume_id: string;
  data: {
    filename: string;
    quality_score: number;
    ai_score: number;
    skills: string[];
    experience_years: number;
    strengths: string[];
    recommendations: string[];
    personalized_feedback: string;
  };
}

export default function CandidateDashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [resumeHistory, setResumeHistory] = useState<ResumeHistory[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<ResumeUploadResponse | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [hasExistingData, setHasExistingData] = useState(false);

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const userRole = localStorage.getItem('user_role');
    
    if (!token || userRole !== 'candidate') {
      router.push('/login');
      return;
    }
  }, [router]);

  // Fetch all candidate data on login
  useEffect(() => {
    const fetchAllData = async () => {
      const token = localStorage.getItem('access_token');
      if (!token) return;

      try {
        // Fetch profile
        const profileResponse = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8001'}/candidate/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (profileResponse.ok) {
          const profileData = await profileResponse.json();
          setProfile(profileData);
          
          // Check if user has existing data
          if (profileData.ai_score > 0 || profileData.resume_url || profileData.skills) {
            setHasExistingData(true);
          }
        }

        // Fetch resume history
        const resumesResponse = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8001'}/candidate/resumes`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (resumesResponse.ok) {
          const resumesData = await resumesResponse.json();
          setResumeHistory(resumesData.resumes || []);
          
          if (resumesData.resumes && resumesData.resumes.length > 0) {
            setHasExistingData(true);
          }
        }

      } catch (error) {
        console.error('Error fetching candidate data:', error);
      } finally {
        setProfileLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const handleResumeUpload = async (file: File) => {
    setIsUploading(true);
    setUploadError(null);
    setUploadSuccess(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_RESUME_API_URL || 'http://localhost:8002'}/api/v1/resume/upload`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        const data: ResumeUploadResponse = await response.json();
        setUploadSuccess(data);
        setHasExistingData(true);
        
        // Refresh all data
        await refreshAllData();
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Upload failed with status: ${response.status}`);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      setUploadError(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const refreshAllData = async () => {
    try {
      const token = localStorage.getItem('access_token');
      
      // Refresh profile
      const profileResponse = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8001'}/candidate/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (profileResponse.ok) {
        const profileData = await profileResponse.json();
        setProfile(profileData);
      }

      // Refresh resume history
      const resumesResponse = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8001'}/candidate/resumes`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (resumesResponse.ok) {
        const resumesData = await resumesResponse.json();
        setResumeHistory(resumesData.resumes || []);
      }
    } catch (error) {
      console.error('Error refreshing data:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_email');
    router.push('/login');
  };

  const handleDownloadResume = (resumeUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Get skills array from profile
  const skillsArray = profile?.skills ? profile.skills.split(', ').filter(skill => skill.trim()) : [];
  const latestResume = resumeHistory[0];
  const userEmail = localStorage.getItem('user_email');

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">RecruitAI</h1>
                <p className="text-sm text-slate-600">Candidate Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">
                  {profile?.full_name || userEmail}
                </p>
                <p className="text-xs text-slate-500 capitalize">Candidate</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Welcome back{profile?.full_name ? `, ${profile.full_name}` : ''}!
          </h2>
          <p className="text-slate-600">
            {hasExistingData 
              ? 'Here\'s your latest profile and resume analysis.' 
              : 'Complete your profile and upload your resume to get started.'
            }
          </p>
        </div>

        {/* Success/Error Messages */}
        {uploadSuccess && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-green-800 mb-2">Resume Uploaded Successfully! 🎉</h3>
                  <div className="space-y-1 text-green-700">
                    <p>AI Score: <span className="font-bold">{uploadSuccess.data.ai_score}/100</span></p>
                    <p>Quality Score: <span className="font-bold">{uploadSuccess.data.quality_score}%</span></p>
                    <p>Experience: <span className="font-bold">{uploadSuccess.data.experience_years} years</span></p>
                    <p>Skills Found: <span className="font-bold">{uploadSuccess.data.skills.length}</span></p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setUploadSuccess(null)}
                  className="text-green-600 hover:text-green-800"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {uploadError && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-red-800 mb-2">Upload Failed</h3>
                  <p className="text-red-700">{uploadError}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setUploadError(null)}
                  className="text-red-600 hover:text-red-800"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards with Real Data */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Resume Score</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${
                (profile?.ai_score ?? 0) > 0 
                  ? (profile?.ai_score ?? 0) >= 80 
                    ? 'text-green-600' 
                    : (profile?.ai_score ?? 0) >= 60 
                      ? 'text-yellow-600' 
                      : 'text-orange-600'
                  : 'text-gray-600'
              }`}>
                {profile?.ai_score || 0}/100
              </div>
              <p className="text-xs text-muted-foreground">
                {(profile?.ai_score ?? 0) > 0 ? 'Based on AI analysis' : 'Upload resume to get score'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile Status</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${
                profile?.profile_completed ? 'text-green-600' : 'text-blue-600'
              }`}>
                {profile?.profile_completed ? 'Complete' : 'Incomplete'}
              </div>
              <p className="text-xs text-muted-foreground">
                {profile?.profile_completed 
                  ? 'Profile is ready for matching' 
                  : 'Complete your profile for better matches'
                }
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Experience</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {profile?.experience_years || 0}
              </div>
              <p className="text-xs text-muted-foreground">Years of experience</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resume Count</CardTitle>
              <History className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-indigo-600">
                {resumeHistory.length}
              </div>
              <p className="text-xs text-muted-foreground">Resumes uploaded</p>
            </CardContent>
          </Card>
        </div>

        {/* Skills Section */}
        {skillsArray.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="w-5 h-5 mr-2" />
                Your Skills
              </CardTitle>
              <CardDescription>Skills identified from your resume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skillsArray.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Resume History Section */}
        {resumeHistory.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="w-5 h-5 mr-2" />
                Resume History ({resumeHistory.length})
              </CardTitle>
              <CardDescription>Your uploaded resumes and AI analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resumeHistory.map((resume, index) => (
                  <div key={resume.id} className="border rounded-lg p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium text-slate-900">
                            {resume.filename}
                          </h4>
                          {index === 0 && (
                            <Badge className="text-xs bg-green-100 text-green-800">
                              Latest
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 mb-2">
                          Uploaded: {new Date(resume.upload_date).toLocaleDateString()} • 
                          Size: {(resume.file_size / 1024 / 1024).toFixed(1)} MB
                        </p>
                        {resume.ai_analysis && (
                          <div className="space-y-2">
                            <p className="text-sm">
                              <span className="font-medium">AI Score:</span> 
                              <span className={`ml-1 font-bold ${
                                resume.ai_analysis.score >= 80 ? 'text-green-600' :
                                resume.ai_analysis.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                              }`}>
                                {resume.ai_analysis.score}/100
                              </span>
                            </p>
                            {resume.ai_analysis.parsed_data?.skills && (
                              <div>
                                <p className="text-sm font-medium mb-1">Skills:</p>
                                <div className="flex flex-wrap gap-1">
                                  {resume.ai_analysis.parsed_data.skills.slice(0, 6).map((skill, idx) => (
                                    <Badge key={idx} variant="outline" className="text-xs">
                                      {skill}
                                    </Badge>
                                  ))}
                                  {resume.ai_analysis.parsed_data.skills.length > 6 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{resume.ai_analysis.parsed_data.skills.length - 6} more
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDownloadResume(resume.filename, resume.filename)}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Resume Upload Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Upload className="w-5 h-5 mr-2" />
              {resumeHistory.length > 0 ? 'Upload Another Resume' : 'Upload Resume'}
            </CardTitle>
            <CardDescription>
              {resumeHistory.length > 0 
                ? 'Add another resume to your profile for different job applications'
                : 'Upload your resume to unlock AI-powered insights and get scored'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleResumeUpload(file);
                  }
                }}
                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100 disabled:opacity-50"
                disabled={isUploading}
              />
              
              {isUploading && (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                  <p className="text-slate-600">Processing your resume...</p>
                </div>
              )}

              {!hasExistingData && !isUploading && (
                <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
                  <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">
                    Upload your resume to get personalized AI insights and recommendations
                  </p>
                  <p className="text-sm text-slate-500">
                    Supported format: PDF (Max 10MB)
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* AI Feedback Section - Show from latest resume or upload success */}
        {(latestResume?.ai_analysis?.parsed_data || uploadSuccess?.data.personalized_feedback) && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="w-5 h-5 mr-2" />
                AI-Powered Feedback
              </CardTitle>
              <CardDescription>Personalized recommendations for your career</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {uploadSuccess?.data.personalized_feedback && (
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">Latest Feedback</h4>
                    <p className="text-slate-700 leading-relaxed">
                      {uploadSuccess.data.personalized_feedback}
                    </p>
                  </div>
                )}
                
                {((uploadSuccess?.data.recommendations && uploadSuccess.data.recommendations.length > 0) || 
                  latestResume?.ai_analysis?.parsed_data?.recommendations) && (
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">Key Recommendations</h4>
                    <ul className="space-y-1">
                      {(uploadSuccess?.data.recommendations ?? 
                        latestResume?.ai_analysis?.parsed_data?.recommendations ?? []).map((rec, index) => (
                        <li key={index} className="text-slate-700 flex items-start">
                          <span className="text-purple-600 mr-2">•</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {(uploadSuccess?.data.strengths && uploadSuccess.data.strengths.length > 0 || 
                  latestResume?.ai_analysis?.parsed_data?.strengths) && (
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">Your Strengths</h4>
                    <div className="flex flex-wrap gap-2">
                      {(uploadSuccess?.data.strengths ||
                        latestResume?.ai_analysis?.parsed_data?.strengths || []).map((strength, index) => (
                        <Badge
                          key={index}
                          className="bg-green-100 text-green-800"
                        >
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
