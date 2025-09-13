// 'use client'

// import { useState, useEffect } from "react";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { 
//   Brain, Users, TrendingUp, FileText, Upload, LogOut, Search, 
//   Download, Eye, Mail, Phone, MapPin, Calendar, Star, Filter 
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import ProtectedRoute from "@/components/ProtectedRoute";
// import { useAuthContext } from "@/contexts/AuthContext";

// interface Candidate {
//   id: string;
//   email: string;
//   full_name: string | null;
//   phone: string | null;
//   location: string | null;
//   experience_years: number;
//   skills: string[];
//   resume_url: string | null;
//   resume_filename: string | null;
//   file_size: number | null;
//   linkedin_url: string | null;
//   ai_score: number;
//   profile_completed: boolean;
//   user_created_at: string;
//   profile_created_at: string | null;
//   resume_upload_date: string | null;
// }

// interface CandidatesResponse {
//   candidates: Candidate[];
//   total: number;
// }

// function RecruiterDashboardContent() {
//   const router = useRouter();
//   const { user, logout, getToken } = useAuthContext();
//   const [candidates, setCandidates] = useState<Candidate[]>([]);
//   const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [scoreFilter, setScoreFilter] = useState<"all" | "high" | "medium" | "low">("all");
//   const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
//   const [showModal, setShowModal] = useState(false);

//   // Fetch candidates data
//   useEffect(() => {
//     const fetchCandidates = async () => {
//       try {
//         const token = getToken();
//         const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidates`, {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         });

//         if (response.ok) {
//           const data: CandidatesResponse = await response.json();
//           setCandidates(data.candidates);
//           setFilteredCandidates(data.candidates);
//         } else {
//           console.error('Failed to fetch candidates');
//         }
//       } catch (error) {
//         console.error('Error fetching candidates:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCandidates();
//     // Refresh every 30 seconds for real-time updates
//     const interval = setInterval(fetchCandidates, 30000);
//     return () => clearInterval(interval);
//   }, [getToken]);

//   // Filter candidates based on search and score
//   useEffect(() => {
//     let filtered = candidates;

//     // Search filter
//     if (searchTerm) {
//       filtered = filtered.filter(candidate => 
//         candidate.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
//       );
//     }

//     // Score filter
//     if (scoreFilter !== "all") {
//       filtered = filtered.filter(candidate => {
//         if (scoreFilter === "high") return candidate.ai_score >= 80;
//         if (scoreFilter === "medium") return candidate.ai_score >= 50 && candidate.ai_score < 80;
//         if (scoreFilter === "low") return candidate.ai_score < 50;
//         return true;
//       });
//     }

//     setFilteredCandidates(filtered);
//   }, [candidates, searchTerm, scoreFilter]);

//   const handleDownloadResume = async (candidateId: string, filename: string) => {
//     try {
//       const token = getToken();
//       const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidate/${candidateId}/resume`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         // Create download link
//         const downloadUrl = `${process.env.NEXT_PUBLIC_AUTH_API_URL}${data.download_url}`;
//         const link = document.createElement('a');
//         link.href = downloadUrl;
//         link.download = filename || 'resume.pdf';
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//       } else {
//         alert('Failed to download resume');
//       }
//     } catch (error) {
//       console.error('Download error:', error);
//       alert('Error downloading resume');
//     }
//   };

//   const handleViewCandidate = (candidate: Candidate) => {
//     setSelectedCandidate(candidate);
//     setShowModal(true);
//   };

//   const getScoreColor = (score: number) => {
//     if (score >= 80) return "text-green-600 bg-green-100";
//     if (score >= 50) return "text-yellow-600 bg-yellow-100";
//     return "text-red-600 bg-red-100";
//   };

//   const formatDate = (dateString: string | null) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString();
//   };

//   const formatFileSize = (bytes: number | null) => {
//     if (!bytes) return "N/A";
//     return (bytes / 1024 / 1024).toFixed(1) + " MB";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading candidates...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* Header */}
//       <header className="bg-white border-b border-slate-200">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Brain className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-slate-900">RecruitAI</h1>
//                 <p className="text-sm text-slate-600">Recruiter Dashboard</p>
//               </div>
//             </div>

//             <div className="flex items-center space-x-4">
//               <div className="text-right">
//                 <p className="text-sm font-medium text-slate-900">{user?.email}</p>
//                 <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
//               </div>
//               <Button variant="outline" size="sm" onClick={logout}>
//                 <LogOut className="w-4 h-4 mr-2" />
//                 Logout
//               </Button>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto p-6">
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
//               <Users className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{candidates.length}</div>
//               <p className="text-xs text-muted-foreground">
//                 {candidates.filter(c => c.profile_completed).length} with complete profiles
//               </p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">High Scorers</CardTitle>
//               <Star className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-green-600">
//                 {candidates.filter(c => c.ai_score >= 80).length}
//               </div>
//               <p className="text-xs text-muted-foreground">AI Score ≥ 80</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Resumes Uploaded</CardTitle>
//               <FileText className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-blue-600">
//                 {candidates.filter(c => c.resume_url).length}
//               </div>
//               <p className="text-xs text-muted-foreground">Ready for review</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Avg AI Score</CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-purple-600">
//                 {candidates.length > 0 
//                   ? Math.round(candidates.reduce((sum, c) => sum + c.ai_score, 0) / candidates.length)
//                   : 0
//                 }
//               </div>
//               <p className="text-xs text-muted-foreground">Out of 100</p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Filters */}
//         <Card className="mb-6">
//           <CardHeader>
//             <CardTitle>Candidate Search & Filter</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex flex-col md:flex-row gap-4">
//               <div className="flex-1">
//                 <div className="relative">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                   <Input
//                     placeholder="Search by name, email, or skills..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="pl-10"
//                   />
//                 </div>
//               </div>
//               <div className="flex gap-2">
//                 <Button
//                   variant={scoreFilter === "all" ? "default" : "outline"}
//                   size="sm"
//                   onClick={() => setScoreFilter("all")}
//                 >
//                   All Scores
//                 </Button>
//                 <Button
//                   variant={scoreFilter === "high" ? "default" : "outline"}
//                   size="sm"
//                   onClick={() => setScoreFilter("high")}
//                   className="text-green-600"
//                 >
//                   High (80+)
//                 </Button>
//                 <Button
//                   variant={scoreFilter === "medium" ? "default" : "outline"}
//                   size="sm"
//                   onClick={() => setScoreFilter("medium")}
//                   className="text-yellow-600"
//                 >
//                   Medium (50-79)
//                 </Button>
//                 <Button
//                   variant={scoreFilter === "low" ? "default" : "outline"}
//                   size="sm"
//                   onClick={() => setScoreFilter("low")}
//                   className="text-red-600"
//                 >
//                   Low (&lt;50)
//                 </Button>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Candidates List */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Candidates ({filteredCandidates.length})</CardTitle>
//             <CardDescription>Click on candidates to view details or download resumes</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               {filteredCandidates.map((candidate) => (
//                 <div
//                   key={candidate.id}
//                   className="border rounded-lg p-4 hover:bg-slate-50 transition-colors"
//                 >
//                   <div className="flex items-center justify-between">
//                     <div className="flex-1">
//                       <div className="flex items-center space-x-4">
//                         <div className="flex-1">
//                           <h3 className="font-semibold text-slate-900">
//                             {candidate.full_name || "Name not provided"}
//                           </h3>
//                           <div className="flex items-center space-x-4 text-sm text-slate-600 mt-1">
//                             <span className="flex items-center">
//                               <Mail className="w-3 h-3 mr-1" />
//                               {candidate.email}
//                             </span>
//                             {candidate.phone && (
//                               <span className="flex items-center">
//                                 <Phone className="w-3 h-3 mr-1" />
//                                 {candidate.phone}
//                               </span>
//                             )}
//                             {candidate.location && (
//                               <span className="flex items-center">
//                                 <MapPin className="w-3 h-3 mr-1" />
//                                 {candidate.location}
//                               </span>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div className="text-center">
//                           <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreColor(candidate.ai_score)}`}>
//                             AI Score: {candidate.ai_score}/100
//                           </div>
//                           <p className="text-xs text-slate-500 mt-1">
//                             {candidate.experience_years} years exp.
//                           </p>
//                         </div>
//                       </div>

//                       {/* Skills */}
//                       {candidate.skills.length > 0 && (
//                         <div className="flex flex-wrap gap-1 mt-2">
//                           {candidate.skills.slice(0, 5).map((skill, index) => (
//                             <Badge key={index} variant="secondary" className="text-xs">
//                               {skill}
//                             </Badge>
//                           ))}
//                           {candidate.skills.length > 5 && (
//                             <Badge variant="outline" className="text-xs">
//                               +{candidate.skills.length - 5} more
//                             </Badge>
//                           )}
//                         </div>
//                       )}
//                     </div>

//                     <div className="flex items-center space-x-2 ml-4">
//                       <Button
//                         size="sm"
//                         variant="outline"
//                         onClick={() => handleViewCandidate(candidate)}
//                       >
//                         <Eye className="w-4 h-4 mr-1" />
//                         View
//                       </Button>
                      
//                       {candidate.resume_url && candidate.resume_filename && (
//                         <Button
//                           size="sm"
//                           onClick={() => handleDownloadResume(candidate.id, candidate.resume_filename!)}
//                           className="bg-blue-600 hover:bg-blue-700"
//                         >
//                           <Download className="w-4 h-4 mr-1" />
//                           Resume
//                         </Button>
//                       )}
//                     </div>
//                   </div>

//                   <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pt-3 border-t">
//                     <div className="flex space-x-4">
//                       <span>Registered: {formatDate(candidate.user_created_at)}</span>
//                       {candidate.resume_upload_date && (
//                         <span>Resume: {formatDate(candidate.resume_upload_date)}</span>
//                       )}
//                     </div>
//                     <div className="flex items-center space-x-2">
//                       {candidate.profile_completed ? (
//                         <Badge variant="default" className="text-xs">Complete</Badge>
//                       ) : (
//                         <Badge variant="secondary" className="text-xs">Incomplete</Badge>
//                       )}
//                       {candidate.resume_url && (
//                         <Badge variant="outline" className="text-xs">
//                           {formatFileSize(candidate.file_size)}
//                         </Badge>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {filteredCandidates.length === 0 && (
//                 <div className="text-center py-8">
//                   <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
//                   <p className="text-slate-600">No candidates found matching your criteria</p>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Candidate Detail Modal */}
//         {showModal && selectedCandidate && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-xl font-bold">
//                   {selectedCandidate.full_name || "Candidate Details"}
//                 </h2>
//                 <Button variant="ghost" onClick={() => setShowModal(false)}>
//                   ×
//                 </Button>
//               </div>

//               <div className="space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Email</label>
//                     <p className="text-slate-900">{selectedCandidate.email}</p>
//                   </div>
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">AI Score</label>
//                     <p className={`font-bold ${
//                       selectedCandidate.ai_score >= 80 ? 'text-green-600' :
//                       selectedCandidate.ai_score >= 50 ? 'text-yellow-600' : 'text-red-600'
//                     }`}>
//                       {selectedCandidate.ai_score}/100
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Phone</label>
//                     <p className="text-slate-900">{selectedCandidate.phone || "Not provided"}</p>
//                   </div>
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Location</label>
//                     <p className="text-slate-900">{selectedCandidate.location || "Not provided"}</p>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-sm font-medium text-slate-700">Experience</label>
//                   <p className="text-slate-900">{selectedCandidate.experience_years} years</p>
//                 </div>

//                 {selectedCandidate.skills.length > 0 && (
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Skills</label>
//                     <div className="flex flex-wrap gap-1 mt-1">
//                       {selectedCandidate.skills.map((skill, index) => (
//                         <Badge key={index} variant="secondary">
//                           {skill}
//                         </Badge>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {selectedCandidate.linkedin_url && (
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">LinkedIn</label>
//                     <a 
//                       href={selectedCandidate.linkedin_url} 
//                       target="_blank" 
//                       rel="noopener noreferrer"
//                       className="text-blue-600 hover:underline"
//                     >
//                       {selectedCandidate.linkedin_url}
//                     </a>
//                   </div>
//                 )}

//                 <div className="flex space-x-2">
//                   {selectedCandidate.resume_url && selectedCandidate.resume_filename && (
//                     <Button
//                       onClick={() => handleDownloadResume(selectedCandidate.id, selectedCandidate.resume_filename!)}
//                       className="bg-blue-600 hover:bg-blue-700"
//                     >
//                       <Download className="w-4 h-4 mr-2" />
//                       Download Resume
//                     </Button>
//                   )}
//                   <Button variant="outline" onClick={() => setShowModal(false)}>
//                     Close
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// export default function RecruiterDashboard() {
//   return (
//     <ProtectedRoute allowedRoles={["recruiter"]}>
//       <RecruiterDashboardContent />
//     </ProtectedRoute>
//   );
// }




// 'use client'

// import { useState, useEffect } from "react";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Progress } from "@/components/ui/progress";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { 
//   Brain, Users, TrendingUp, FileText, LogOut, Search, 
//   Download, Eye, Mail, Phone, MapPin, Star, Filter, 
//   RefreshCw, BarChart3, PieChart, Calendar, MessageSquare,
//   Target, Award, AlertTriangle, CheckCircle, Clock,
//   SortDesc, SortAsc
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import ProtectedRoute from "@/components/ProtectedRoute";
// import { useAuthContext } from "@/contexts/AuthContext";

// interface Candidate {
//   id: string;
//   email: string;
//   full_name: string | null;
//   phone: string | null;
//   location: string | null;
//   experience_years: number;
//   skills: string[];
//   resume_url: string | null;
//   resume_filename: string | null;
//   file_size: number | null;
//   linkedin_url: string | null;
//   ai_score: number;
//   profile_completed: boolean;
//   user_created_at: string;
//   profile_created_at: string | null;
//   resume_upload_date: string | null;
// }

// interface CandidatesResponse {
//   candidates: Candidate[];
//   total: number;
// }

// interface EvaluationRequest {
//   job_requirements: {
//     title: string;
//     required_skills: string[];
//     required_experience: number;
//     description: string;
//   };
//   candidate_profile: {
//     name: string;
//     skills: string[];
//     experience_years: number;
//     education: any;
//   };
//   resume_content: string;
// }

// interface EvaluationResponse {
//   evaluation_id: string;
//   scores: {
//     technical_skills: number;
//     experience: number;
//     cultural_fit: number;
//     education: number;
//     overall_score: number;
//     confidence: number;
//   };
//   explanation: string;
//   model_used: string;
//   timestamp: string;
// }

// type SortField = 'ai_score' | 'experience_years' | 'created_at' | 'name';
// type SortOrder = 'asc' | 'desc';

// function RecruiterDashboardContent() {
//   const router = useRouter();
//   const { user, logout, getToken } = useAuthContext();
//   const [candidates, setCandidates] = useState<Candidate[]>([]);
//   const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [scoreFilter, setScoreFilter] = useState<"all" | "high" | "medium" | "low">("all");
//   const [experienceFilter, setExperienceFilter] = useState<"all" | "junior" | "mid" | "senior">("all");
//   const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
//   const [showModal, setShowModal] = useState(false);
//   const [evaluatingCandidate, setEvaluatingCandidate] = useState<string | null>(null);
//   const [evaluationResults, setEvaluationResults] = useState<Record<string, EvaluationResponse>>({});
//   const [sortField, setSortField] = useState<SortField>('ai_score');
//   const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
//   const [activeTab, setActiveTab] = useState<'candidates' | 'analytics'>('candidates');
//   const [refreshing, setRefreshing] = useState(false);

//   // Fetch candidates data
//   useEffect(() => {
//     const fetchCandidates = async () => {
//       try {
//         const token = getToken();
//         const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidates`, {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         });

//         if (response.ok) {
//           const data: CandidatesResponse = await response.json();
//           setCandidates(data.candidates);
//           setFilteredCandidates(data.candidates);
//         } else {
//           console.error('Failed to fetch candidates');
//         }
//       } catch (error) {
//         console.error('Error fetching candidates:', error);
//       } finally {
//         setLoading(false);
//         setRefreshing(false);
//       }
//     };

//     fetchCandidates();
//   }, [getToken]);

//   // Filter and sort candidates
//   useEffect(() => {
//     let filtered = candidates;

//     // Search filter
//     if (searchTerm) {
//       filtered = filtered.filter(candidate => 
//         candidate.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
//         candidate.location?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     // Score filter
//     if (scoreFilter !== "all") {
//       filtered = filtered.filter(candidate => {
//         if (scoreFilter === "high") return candidate.ai_score >= 80;
//         if (scoreFilter === "medium") return candidate.ai_score >= 50 && candidate.ai_score < 80;
//         if (scoreFilter === "low") return candidate.ai_score < 50;
//         return true;
//       });
//     }

//     // Experience filter
//     if (experienceFilter !== "all") {
//       filtered = filtered.filter(candidate => {
//         if (experienceFilter === "junior") return candidate.experience_years <= 2;
//         if (experienceFilter === "mid") return candidate.experience_years > 2 && candidate.experience_years <= 5;
//         if (experienceFilter === "senior") return candidate.experience_years > 5;
//         return true;
//       });
//     }

//     // Sort
//     filtered.sort((a, b) => {
//       let aValue: any, bValue: any;
      
//       switch (sortField) {
//         case 'ai_score':
//           aValue = a.ai_score;
//           bValue = b.ai_score;
//           break;
//         case 'experience_years':
//           aValue = a.experience_years;
//           bValue = b.experience_years;
//           break;
//         case 'created_at':
//           aValue = new Date(a.user_created_at).getTime();
//           bValue = new Date(b.user_created_at).getTime();
//           break;
//         case 'name':
//           aValue = a.full_name || a.email;
//           bValue = b.full_name || b.email;
//           break;
//         default:
//           aValue = a.ai_score;
//           bValue = b.ai_score;
//       }

//       if (sortOrder === 'asc') {
//         return aValue > bValue ? 1 : -1;
//       } else {
//         return aValue < bValue ? 1 : -1;
//       }
//     });

//     setFilteredCandidates(filtered);
//   }, [candidates, searchTerm, scoreFilter, experienceFilter, sortField, sortOrder]);

//   const handleRefresh = async () => {
//     setRefreshing(true);
//     setLoading(true);
//     // The useEffect will handle the actual refresh
//   };

//   const handleDownloadResume = async (candidateId: string, filename: string) => {
//     try {
//       const token = getToken();
//       const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidate/${candidateId}/resume`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         const downloadUrl = `${process.env.NEXT_PUBLIC_AUTH_API_URL}${data.download_url}`;
//         const link = document.createElement('a');
//         link.href = downloadUrl;
//         link.download = filename || 'resume.pdf';
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//       } else {
//         alert('Failed to download resume');
//       }
//     } catch (error) {
//       console.error('Download error:', error);
//       alert('Error downloading resume');
//     }
//   };

//   const handleEvaluateCandidate = async (candidate: Candidate) => {
//     setEvaluatingCandidate(candidate.id);
    
//     try {
//       const token = getToken();
      
//       // First get the resume content
//       const resumeResponse = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidate/${candidate.id}/resume`, {
//         headers: { 'Authorization': `Bearer ${token}` },
//       });
      
//       let resumeContent = "Resume content not available";
//       if (resumeResponse.ok) {
//         const resumeData = await resumeResponse.json();
//         resumeContent = resumeData.content_preview || "Resume content processed";
//       }

//       // Prepare evaluation request
//       const evaluationRequest: EvaluationRequest = {
//         job_requirements: {
//           title: "Software Developer", // Default job title - can be customized
//           required_skills: ["Python", "JavaScript", "React", "Node.js"], // Default skills
//           required_experience: 3,
//           description: "Looking for a skilled software developer with experience in modern web technologies"
//         },
//         candidate_profile: {
//           name: candidate.full_name || candidate.email,
//           skills: candidate.skills,
//           experience_years: candidate.experience_years,
//           education: {} // Can be expanded
//         },
//         resume_content: resumeContent
//       };

//       // Send to AI evaluation service
//       const evaluationResponse = await fetch(`${process.env.NEXT_PUBLIC_AI_EVAL_API_URL}/api/v1/ai-evaluation/match`, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(evaluationRequest),
//       });

//       if (evaluationResponse.ok) {
//         const evaluationData: EvaluationResponse = await evaluationResponse.json();
//         setEvaluationResults(prev => ({
//           ...prev,
//           [candidate.id]: evaluationData
//         }));
//       } else {
//         console.error('AI evaluation failed');
//         alert('AI evaluation failed. Please try again.');
//       }
//     } catch (error) {
//       console.error('Evaluation error:', error);
//       alert('Error during AI evaluation');
//     } finally {
//       setEvaluatingCandidate(null);
//     }
//   };

//   const handleViewCandidate = (candidate: Candidate) => {
//     setSelectedCandidate(candidate);
//     setShowModal(true);
//   };

//   const getScoreColor = (score: number) => {
//     if (score >= 80) return "text-green-600 bg-green-100";
//     if (score >= 50) return "text-yellow-600 bg-yellow-100";
//     return "text-red-600 bg-red-100";
//   };

//   const formatDate = (dateString: string | null) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const formatFileSize = (bytes: number | null) => {
//     if (!bytes) return "N/A";
//     return (bytes / 1024 / 1024).toFixed(1) + " MB";
//   };

//   const getCandidateStats = () => {
//     const total = candidates.length;
//     const highScorers = candidates.filter(c => c.ai_score >= 80).length;
//     const withResumes = candidates.filter(c => c.resume_url).length;
//     const avgScore = total > 0 ? Math.round(candidates.reduce((sum, c) => sum + c.ai_score, 0) / total) : 0;
//     const completed = candidates.filter(c => c.profile_completed).length;

//     return { total, highScorers, withResumes, avgScore, completed };
//   };

//   const stats = getCandidateStats();

//   if (loading && !refreshing) {
//     return (
//       <div className="min-h-screen bg-slate-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading candidates...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* Header */}
//       <header className="bg-white border-b border-slate-200">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Brain className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-slate-900">RecruitAI</h1>
//                 <p className="text-sm text-slate-600">Recruiter Dashboard</p>
//               </div>
//             </div>

//             <div className="flex items-center space-x-4">
//               <div className="text-right">
//                 <p className="text-sm font-medium text-slate-900">{user?.email}</p>
//                 <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <Button 
//                   variant="outline" 
//                   size="sm" 
//                   onClick={handleRefresh}
//                   disabled={refreshing}
//                 >
//                   <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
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
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
//               <Users className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{stats.total}</div>
//               <p className="text-xs text-muted-foreground">
//                 {stats.completed} with complete profiles
//               </p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">High Scorers</CardTitle>
//               <Star className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-green-600">{stats.highScorers}</div>
//               <p className="text-xs text-muted-foreground">AI Score ≥ 80</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Resumes</CardTitle>
//               <FileText className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-blue-600">{stats.withResumes}</div>
//               <p className="text-xs text-muted-foreground">Ready for review</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Avg AI Score</CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-purple-600">{stats.avgScore}</div>
//               <p className="text-xs text-muted-foreground">Out of 100</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
//               <CheckCircle className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-indigo-600">
//                 {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
//               </div>
//               <p className="text-xs text-muted-foreground">Profile completion</p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Tabs */}
//         <Tabs value={activeTab} onValueChange={(value: any) => setActiveTab(value)} className="w-full">
//           <TabsList className="mb-6">
//             <TabsTrigger value="candidates" className="flex items-center space-x-2">
//               <Users className="w-4 h-4" />
//               <span>Candidates</span>
//             </TabsTrigger>
//             <TabsTrigger value="analytics" className="flex items-center space-x-2">
//               <BarChart3 className="w-4 h-4" />
//               <span>Analytics</span>
//             </TabsTrigger>
//           </TabsList>

//           {/* Candidates Tab */}
//           <TabsContent value="candidates" className="space-y-6">
//             {/* Filters */}
//             <Card>
//               <CardHeader>
//                 <CardTitle>Search & Filter Candidates</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   {/* Search Bar */}
//                   <div className="relative">
//                     <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                     <Input
//                       placeholder="Search by name, email, skills, or location..."
//                       value={searchTerm}
//                       onChange={(e) => setSearchTerm(e.target.value)}
//                       className="pl-10"
//                     />
//                   </div>

//                   {/* Filter Buttons */}
//                   <div className="flex flex-wrap gap-2">
//                     {/* Score Filters */}
//                     <div className="flex gap-2">
//                       <Button
//                         variant={scoreFilter === "all" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setScoreFilter("all")}
//                       >
//                         All Scores
//                       </Button>
//                       <Button
//                         variant={scoreFilter === "high" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setScoreFilter("high")}
//                       >
//                         High (80+)
//                       </Button>
//                       <Button
//                         variant={scoreFilter === "medium" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setScoreFilter("medium")}
//                       >
//                         Medium (50-79)
//                       </Button>
//                       <Button
//                         variant={scoreFilter === "low" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setScoreFilter("low")}
//                       >
//                         Low (&lt;50)
//                       </Button>
//                     </div>

//                     {/* Experience Filters */}
//                     <div className="flex gap-2">
//                       <Button
//                         variant={experienceFilter === "all" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setExperienceFilter("all")}
//                       >
//                         All Experience
//                       </Button>
//                       <Button
//                         variant={experienceFilter === "junior" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setExperienceFilter("junior")}
//                       >
//                         Junior (0-2 yrs)
//                       </Button>
//                       <Button
//                         variant={experienceFilter === "mid" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setExperienceFilter("mid")}
//                       >
//                         Mid (3-5 yrs)
//                       </Button>
//                       <Button
//                         variant={experienceFilter === "senior" ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setExperienceFilter("senior")}
//                       >
//                         Senior (5+ yrs)
//                       </Button>
//                     </div>
//                   </div>

//                   {/* Sort Options */}
//                   <div className="flex items-center gap-2">
//                     <span className="text-sm font-medium">Sort by:</span>
//                     <Button
//                       variant={sortField === 'ai_score' ? "default" : "outline"}
//                       size="sm"
//                       onClick={() => setSortField('ai_score')}
//                     >
//                       AI Score
//                     </Button>
//                     <Button
//                       variant={sortField === 'experience_years' ? "default" : "outline"}
//                       size="sm"
//                       onClick={() => setSortField('experience_years')}
//                     >
//                       Experience
//                     </Button>
//                     <Button
//                       variant={sortField === 'created_at' ? "default" : "outline"}
//                       size="sm"
//                       onClick={() => setSortField('created_at')}
//                     >
//                       Date Joined
//                     </Button>
//                     <Button
//                       variant={sortField === 'name' ? "default" : "outline"}
//                       size="sm"
//                       onClick={() => setSortField('name')}
//                     >
//                       Name
//                     </Button>
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
//                     >
//                       {sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
//                     </Button>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Candidates List */}
//             <Card>
//               <CardHeader>
//                 <div className="flex justify-between items-center">
//                   <div>
//                     <CardTitle>Candidates ({filteredCandidates.length})</CardTitle>
//                     <CardDescription>Manage and evaluate your candidate pool</CardDescription>
//                   </div>
//                   {refreshing && <Clock className="w-4 h-4 animate-spin text-blue-600" />}
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   {filteredCandidates.map((candidate) => (
//                     <div
//                       key={candidate.id}
//                       className="border rounded-lg p-4 hover:bg-slate-50 transition-colors"
//                     >
//                       <div className="flex items-start justify-between">
//                         <div className="flex-1">
//                           {/* Header Row */}
//                           <div className="flex items-center justify-between mb-2">
//                             <div className="flex items-center space-x-4">
//                               <div>
//                                 <h3 className="font-semibold text-slate-900">
//                                   {candidate.full_name || "Name not provided"}
//                                 </h3>
//                                 <div className="flex items-center space-x-4 text-sm text-slate-600 mt-1">
//                                   <span className="flex items-center">
//                                     <Mail className="w-3 h-3 mr-1" />
//                                     {candidate.email}
//                                   </span>
//                                   {candidate.phone && (
//                                     <span className="flex items-center">
//                                       <Phone className="w-3 h-3 mr-1" />
//                                       {candidate.phone}
//                                     </span>
//                                   )}
//                                   {candidate.location && (
//                                     <span className="flex items-center">
//                                       <MapPin className="w-3 h-3 mr-1" />
//                                       {candidate.location}
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                             </div>

//                             {/* AI Score */}
//                             <div className="text-center">
//                               <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(candidate.ai_score)}`}>
//                                 <Brain className="w-4 h-4 mr-1" />
//                                 {candidate.ai_score}/100
//                               </div>
//                               <p className="text-xs text-slate-500 mt-1">
//                                 {candidate.experience_years} years exp.
//                               </p>
//                             </div>
//                           </div>

//                           {/* Skills */}
//                           {candidate.skills.length > 0 && (
//                             <div className="flex flex-wrap gap-1 mb-3">
//                               {candidate.skills.slice(0, 8).map((skill, index) => (
//                                 <Badge key={index} variant="secondary" className="text-xs">
//                                   {skill}
//                                 </Badge>
//                               ))}
//                               {candidate.skills.length > 8 && (
//                                 <Badge variant="outline" className="text-xs">
//                                   +{candidate.skills.length - 8} more
//                                 </Badge>
//                               )}
//                             </div>
//                           )}

//                           {/* AI Evaluation Results */}
//                           {evaluationResults[candidate.id] && (
//                             <div className="bg-blue-50 rounded-lg p-3 mb-3">
//                               <div className="flex items-center justify-between mb-2">
//                                 <span className="text-sm font-medium text-blue-800">AI Evaluation</span>
//                                 <span className="text-xs text-blue-600">
//                                   {formatDate(evaluationResults[candidate.id].timestamp)}
//                                 </span>
//                               </div>
//                               <div className="grid grid-cols-4 gap-2 text-xs">
//                                 <div>
//                                   <span className="text-slate-600">Technical:</span>
//                                   <span className="font-medium ml-1">
//                                     {evaluationResults[candidate.id].scores.technical_skills}/100
//                                   </span>
//                                 </div>
//                                 <div>
//                                   <span className="text-slate-600">Experience:</span>
//                                   <span className="font-medium ml-1">
//                                     {evaluationResults[candidate.id].scores.experience}/100
//                                   </span>
//                                 </div>
//                                 <div>
//                                   <span className="text-slate-600">Cultural Fit:</span>
//                                   <span className="font-medium ml-1">
//                                     {evaluationResults[candidate.id].scores.cultural_fit}/100
//                                   </span>
//                                 </div>
//                                 <div>
//                                   <span className="text-slate-600">Overall:</span>
//                                   <span className="font-bold text-blue-700 ml-1">
//                                     {evaluationResults[candidate.id].scores.overall_score}/100
//                                   </span>
//                                 </div>
//                               </div>
//                             </div>
//                           )}
//                         </div>

//                         {/* Action Buttons */}
//                         <div className="flex items-center space-x-2 ml-4">
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() => handleViewCandidate(candidate)}
//                           >
//                             <Eye className="w-4 h-4 mr-1" />
//                             View
//                           </Button>
                          
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() => handleEvaluateCandidate(candidate)}
//                             disabled={evaluatingCandidate === candidate.id}
//                             className="bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100"
//                           >
//                             {evaluatingCandidate === candidate.id ? (
//                               <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin mr-1" />
//                             ) : (
//                               <Brain className="w-4 h-4 mr-1" />
//                             )}
//                             AI Eval
//                           </Button>
                          
//                           {candidate.resume_url && candidate.resume_filename && (
//                             <Button
//                               size="sm"
//                               onClick={() => handleDownloadResume(candidate.id, candidate.resume_filename!)}
//                               className="bg-blue-600 hover:bg-blue-700"
//                             >
//                               <Download className="w-4 h-4 mr-1" />
//                               Resume
//                             </Button>
//                           )}
//                         </div>
//                       </div>

//                       {/* Footer Info */}
//                       <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pt-3 border-t">
//                         <div className="flex space-x-4">
//                           <span>Joined: {formatDate(candidate.user_created_at)}</span>
//                           {candidate.resume_upload_date && (
//                             <span>Resume: {formatDate(candidate.resume_upload_date)}</span>
//                           )}
//                         </div>
//                         <div className="flex items-center space-x-2">
//                           {candidate.profile_completed ? (
//                             <Badge variant="default" className="text-xs bg-green-100 text-green-800">
//                               <CheckCircle className="w-3 h-3 mr-1" />
//                               Complete
//                             </Badge>
//                           ) : (
//                             <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">
//                               <AlertTriangle className="w-3 h-3 mr-1" />
//                               Incomplete
//                             </Badge>
//                           )}
//                           {candidate.resume_url && (
//                             <Badge variant="outline" className="text-xs">
//                               {formatFileSize(candidate.file_size)}
//                             </Badge>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}

//                   {filteredCandidates.length === 0 && (
//                     <div className="text-center py-12">
//                       <Users className="w-16 h-16 text-slate-400 mx-auto mb-4" />
//                       <h3 className="text-lg font-semibold text-slate-900 mb-2">
//                         No candidates found
//                       </h3>
//                       <p className="text-slate-600">
//                         Try adjusting your search criteria or filters
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* Analytics Tab */}
//           <TabsContent value="analytics" className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Score Distribution */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Score Distribution</CardTitle>
//                   <CardDescription>AI scores across all candidates</CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <span className="text-sm">High Scorers (80-100)</span>
//                       <div className="flex items-center space-x-2">
//                         <div className="w-24 bg-slate-200 rounded-full h-2">
//                           <div 
//                             className="bg-green-500 h-2 rounded-full"
//                             style={{ width: `${stats.total > 0 ? (stats.highScorers / stats.total) * 100 : 0}%` }}
//                           ></div>
//                         </div>
//                         <span className="text-sm font-medium">{stats.highScorers}</span>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center justify-between">
//                       <span className="text-sm">Medium Scorers (50-79)</span>
//                       <div className="flex items-center space-x-2">
//                         <div className="w-24 bg-slate-200 rounded-full h-2">
//                           <div 
//                             className="bg-yellow-500 h-2 rounded-full"
//                             style={{ width: `${stats.total > 0 ? (candidates.filter(c => c.ai_score >= 50 && c.ai_score < 80).length / stats.total) * 100 : 0}%` }}
//                           ></div>
//                         </div>
//                         <span className="text-sm font-medium">
//                           {candidates.filter(c => c.ai_score >= 50 && c.ai_score < 80).length}
//                         </span>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center justify-between">
//                       <span className="text-sm">Low Scorers (&lt;50)</span>
//                       <div className="flex items-center space-x-2">
//                         <div className="w-24 bg-slate-200 rounded-full h-2">
//                           <div 
//                             className="bg-red-500 h-2 rounded-full"
//                             style={{ width: `${stats.total > 0 ? (candidates.filter(c => c.ai_score < 50).length / stats.total) * 100 : 0}%` }}
//                           ></div>
//                         </div>
//                         <span className="text-sm font-medium">
//                           {candidates.filter(c => c.ai_score < 50).length}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               {/* Experience Distribution */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Experience Levels</CardTitle>
//                   <CardDescription>Years of experience distribution</CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-4">
//                     {['Junior (0-2 yrs)', 'Mid-level (3-5 yrs)', 'Senior (6+ yrs)'].map((level, index) => {
//                       const count = index === 0 
//                         ? candidates.filter(c => c.experience_years <= 2).length
//                         : index === 1 
//                         ? candidates.filter(c => c.experience_years >= 3 && c.experience_years <= 5).length
//                         : candidates.filter(c => c.experience_years > 5).length;
                      
//                       return (
//                         <div key={level} className="flex items-center justify-between">
//                           <span className="text-sm">{level}</span>
//                           <div className="flex items-center space-x-2">
//                             <div className="w-24 bg-slate-200 rounded-full h-2">
//                               <div 
//                                 className={`h-2 rounded-full ${
//                                   index === 0 ? 'bg-blue-500' : 
//                                   index === 1 ? 'bg-purple-500' : 'bg-indigo-500'
//                                 }`}
//                                 style={{ width: `${stats.total > 0 ? (count / stats.total) * 100 : 0}%` }}
//                               ></div>
//                             </div>
//                             <span className="text-sm font-medium">{count}</span>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>

//             {/* Recent Activity */}
//             <Card>
//               <CardHeader>
//                 <CardTitle>Recent Activity</CardTitle>
//                 <CardDescription>Latest candidate registrations and updates</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-3">
//                   {candidates
//                     .slice(0, 5)
//                     .sort((a, b) => new Date(b.user_created_at).getTime() - new Date(a.user_created_at).getTime())
//                     .map((candidate) => (
//                       <div key={candidate.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50">
//                         <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
//                           {(candidate.full_name || candidate.email).charAt(0).toUpperCase()}
//                         </div>
//                         <div className="flex-1">
//                           <p className="text-sm font-medium">
//                             {candidate.full_name || candidate.email} joined
//                           </p>
//                           <p className="text-xs text-slate-500">
//                             {formatDate(candidate.user_created_at)}
//                           </p>
//                         </div>
//                         <Badge 
//                           variant={candidate.ai_score >= 80 ? 'default' : 'secondary'} 
//                           className="text-xs"
//                         >
//                           {candidate.ai_score}/100
//                         </Badge>
//                       </div>
//                     ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>

//         {/* Candidate Detail Modal */}
//         {showModal && selectedCandidate && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-xl font-bold">
//                   {selectedCandidate.full_name || "Candidate Details"}
//                 </h2>
//                 <Button variant="ghost" onClick={() => setShowModal(false)}>
//                   ×
//                 </Button>
//               </div>

//               <div className="space-y-6">
//                 {/* Basic Info */}
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Email</label>
//                     <p className="text-slate-900">{selectedCandidate.email}</p>
//                   </div>
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">AI Score</label>
//                     <div className="flex items-center space-x-2">
//                       <span className={`font-bold ${
//                         selectedCandidate.ai_score >= 80 ? 'text-green-600' :
//                         selectedCandidate.ai_score >= 50 ? 'text-yellow-600' : 'text-red-600'
//                       }`}>
//                         {selectedCandidate.ai_score}/100
//                       </span>
//                       <Progress value={selectedCandidate.ai_score} className="w-24 h-2" />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Phone</label>
//                     <p className="text-slate-900">{selectedCandidate.phone || "Not provided"}</p>
//                   </div>
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Location</label>
//                     <p className="text-slate-900">{selectedCandidate.location || "Not provided"}</p>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-sm font-medium text-slate-700">Experience</label>
//                   <p className="text-slate-900">{selectedCandidate.experience_years} years</p>
//                 </div>

//                 {/* Skills */}
//                 {selectedCandidate.skills.length > 0 && (
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">Skills</label>
//                     <div className="flex flex-wrap gap-1 mt-1">
//                       {selectedCandidate.skills.map((skill, index) => (
//                         <Badge key={index} variant="secondary">
//                           {skill}
//                         </Badge>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {/* LinkedIn */}
//                 {selectedCandidate.linkedin_url && (
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">LinkedIn</label>
//                     <a 
//                       href={selectedCandidate.linkedin_url} 
//                       target="_blank" 
//                       rel="noopener noreferrer"
//                       className="text-blue-600 hover:underline"
//                     >
//                       {selectedCandidate.linkedin_url}
//                     </a>
//                   </div>
//                 )}

//                 {/* AI Evaluation Results */}
//                 {evaluationResults[selectedCandidate.id] && (
//                   <div>
//                     <label className="text-sm font-medium text-slate-700">AI Evaluation</label>
//                     <div className="mt-2 p-4 bg-blue-50 rounded-lg">
//                       <div className="grid grid-cols-2 gap-4 mb-4">
//                         <div>
//                           <span className="text-sm text-slate-600">Technical Skills:</span>
//                           <span className="font-medium ml-2">
//                             {evaluationResults[selectedCandidate.id].scores.technical_skills}/100
//                           </span>
//                         </div>
//                         <div>
//                           <span className="text-sm text-slate-600">Experience:</span>
//                           <span className="font-medium ml-2">
//                             {evaluationResults[selectedCandidate.id].scores.experience}/100
//                           </span>
//                         </div>
//                         <div>
//                           <span className="text-sm text-slate-600">Cultural Fit:</span>
//                           <span className="font-medium ml-2">
//                             {evaluationResults[selectedCandidate.id].scores.cultural_fit}/100
//                           </span>
//                         </div>
//                         <div>
//                           <span className="text-sm text-slate-600">Overall:</span>
//                           <span className="font-bold text-blue-700 ml-2">
//                             {evaluationResults[selectedCandidate.id].scores.overall_score}/100
//                           </span>
//                         </div>
//                       </div>
//                       <div>
//                         <span className="text-sm font-medium text-slate-700">AI Explanation:</span>
//                         <p className="text-sm text-slate-600 mt-1">
//                           {evaluationResults[selectedCandidate.id].explanation}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {/* Actions */}
//                 <div className="flex space-x-2 pt-4 border-t">
//                   {selectedCandidate.resume_url && selectedCandidate.resume_filename && (
//                     <Button
//                       onClick={() => handleDownloadResume(selectedCandidate.id, selectedCandidate.resume_filename!)}
//                       className="bg-blue-600 hover:bg-blue-700"
//                     >
//                       <Download className="w-4 h-4 mr-2" />
//                       Download Resume
//                     </Button>
//                   )}
//                   <Button
//                     variant="outline"
//                     onClick={() => handleEvaluateCandidate(selectedCandidate)}
//                     disabled={evaluatingCandidate === selectedCandidate.id}
//                   >
//                     {evaluatingCandidate === selectedCandidate.id ? (
//                       <div className="w-4 h-4 border-2 border-slate-600 border-t-transparent rounded-full animate-spin mr-2" />
//                     ) : (
//                       <Brain className="w-4 h-4 mr-2" />
//                     )}
//                     Run AI Evaluation
//                   </Button>
//                   <Button variant="outline" onClick={() => setShowModal(false)}>
//                     Close
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// export default function RecruiterDashboard() {
//   return (
//     <ProtectedRoute allowedRoles={["recruiter"]}>
//       <RecruiterDashboardContent />
//     </ProtectedRoute>
//   );
// }




'use client'

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Brain, Users, TrendingUp, FileText, Upload, LogOut, Search, 
  Download, Eye, Mail, Phone, MapPin, Calendar, Star, Filter,
  AlertTriangle, CheckCircle, XCircle, BarChart3, MessageSquare,
  Bot, Sparkles, Target, Shield
} from "lucide-react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuthContext } from "@/contexts/AuthContext";

interface Candidate {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  location: string | null;
  experience_years: number;
  skills: string[];
  resume_url: string | null;
  resume_filename: string | null;
  file_size: number | null;
  linkedin_url: string | null;
  ai_score: number;
  profile_completed: boolean;
  user_created_at: string;
  profile_created_at: string | null;
  resume_upload_date: string | null;
  latest_evaluation?: {
    overall_score: number;
    confidence_level: number;
    technical_score: number;
    experience_score: number;
    cultural_fit_score: number;
  } | null;
}

interface BiasAlert {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  message: string;
  recommendations: string[];
  timestamp: string;
}

interface BiasAnalysis {
  overall_bias_detected: boolean;
  bias_score: number;
  diversity_score: number;
  detailed_analysis: {
    gender: any;
    university: any;
    experience: any;
  };
  alerts: BiasAlert[];
  priority_recommendations: string[];
}

interface CandidatesResponse {
  candidates: Candidate[];
  total: number;
  stats: {
    total_candidates: number;
    completed_profiles: number;
    with_resumes: number;
    high_scorers: number;
    medium_scorers: number;
    low_scorers: number;
    average_score: number;
  };
}

function RecruiterDashboardContent() {
  const router = useRouter();
  const { user, logout, getToken } = useAuthContext();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [scoreFilter, setScoreFilter] = useState<"all" | "high" | "medium" | "low">("all");
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [stats, setStats] = useState<CandidatesResponse['stats'] | null>(null);
  const [biasAnalysis, setBiasAnalysis] = useState<BiasAnalysis | null>(null);
  const [biasLoading, setBiasLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("candidates");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");

  // Fetch candidates data
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const token = getToken();
        const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidates`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const data: CandidatesResponse = await response.json();
          setCandidates(data.candidates);
          setFilteredCandidates(data.candidates);
          setStats(data.stats);
          
          // Automatically run bias analysis on candidate pool
          if (data.candidates.length > 0) {
            await performBiasAnalysis(data.candidates);
          }
        } else {
          console.error('Failed to fetch candidates');
        }
      } catch (error) {
        console.error('Error fetching candidates:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, [getToken]);

  // Perform bias analysis
  const performBiasAnalysis = async (candidateList: Candidate[]) => {
    setBiasLoading(true);
    try {
      const token = getToken();
      const response = await fetch('http://localhost:8005/api/v1/bias/analyze', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          candidates: candidateList.map(c => ({
            id: c.id,
            full_name: c.full_name,
            email: c.email,
            experience_years: c.experience_years,
            education: c.skills.join(', '), // Simplified for demo
            skills: c.skills
          })),
          job_id: "current-pool",
          organization_id: "org-123"
        }),
      });

      if (response.ok) {
        const analysis: BiasAnalysis = await response.json();
        setBiasAnalysis(analysis);
      }
    } catch (error) {
      console.error('Bias analysis failed:', error);
    } finally {
      setBiasLoading(false);
    }
  };

  // Filter candidates
  useEffect(() => {
    let filtered = candidates;

    if (searchTerm) {
      filtered = filtered.filter(candidate => 
        candidate.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (scoreFilter !== "all") {
      filtered = filtered.filter(candidate => {
        if (scoreFilter === "high") return candidate.ai_score >= 80;
        if (scoreFilter === "medium") return candidate.ai_score >= 50 && candidate.ai_score < 80;
        if (scoreFilter === "low") return candidate.ai_score < 50;
        return true;
      });
    }

    setFilteredCandidates(filtered);
  }, [candidates, searchTerm, scoreFilter]);

  // AI Query Handler
  const handleAiQuery = async () => {
    if (!aiQuery.trim()) return;
    
    try {
      // Simulate AI response based on query
      let response = "";
      const queryLower = aiQuery.toLowerCase();
      
      if (queryLower.includes('python') && queryLower.includes('developer')) {
        const pythonDevs = candidates.filter(c => 
          c.skills.some(skill => skill.toLowerCase().includes('python'))
        );
        response = `Found ${pythonDevs.length} Python developers in your candidate pool. Average AI score: ${
          Math.round(pythonDevs.reduce((sum, c) => sum + c.ai_score, 0) / pythonDevs.length)
        }. Top candidate: ${pythonDevs.sort((a, b) => b.ai_score - a.ai_score)[0]?.full_name || 'N/A'}`;
      } else if (queryLower.includes('bias') || queryLower.includes('diversity')) {
        if (biasAnalysis) {
          response = `Diversity analysis: ${biasAnalysis.diversity_score}% diversity score. ${
            biasAnalysis.overall_bias_detected ? 
            `⚠️ Bias detected in ${biasAnalysis.alerts.length} areas. ` : 
            '✅ No significant bias detected. '
          }Gender balance, university diversity, and experience levels analyzed.`;
        } else {
          response = "Running bias analysis... Please check the Diversity tab for detailed results.";
        }
      } else if (queryLower.includes('top') || queryLower.includes('best')) {
        const topCandidates = candidates.sort((a, b) => b.ai_score - a.ai_score).slice(0, 3);
        response = `Top 3 candidates by AI score: ${topCandidates.map(c => 
          `${c.full_name || c.email} (${c.ai_score})`
        ).join(', ')}`;
      } else {
        response = `I can help you find candidates, analyze bias patterns, review top performers, or provide insights about your candidate pool. Try asking about "Python developers", "bias analysis", or "top candidates".`;
      }
      
      setAiResponse(response);
    } catch (error) {
      setAiResponse("Sorry, I encountered an error processing your request.");
    }
  };

  const handleDownloadResume = async (candidateId: string, filename: string) => {
    try {
      const token = getToken();
      const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL}/candidate/${candidateId}/resume`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const downloadUrl = `${process.env.NEXT_PUBLIC_AUTH_API_URL}${data.download_url}`;
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename || 'resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        alert('Failed to download resume');
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('Error downloading resume');
    }
  };

  const handleViewCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setShowModal(true);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 50) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getBiasAlertColor = (severity: string) => {
    if (severity === 'high') return "border-red-500 bg-red-50";
    if (severity === 'medium') return "border-yellow-500 bg-yellow-50";
    return "border-blue-500 bg-blue-50";
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return "N/A";
    return (bytes / 1024 / 1024).toFixed(1) + " MB";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading recruiter dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">RecruitAI</h1>
                <p className="text-sm text-slate-600">Recruiter Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{user?.email}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
              </div>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {/* AI Collaboration Bar */}
        <Card className="mb-6 border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Ask AI about candidates, bias patterns, or hiring insights..."
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAiQuery()}
                    className="flex-1"
                  />
                  <Button onClick={handleAiQuery} className="bg-purple-600 hover:bg-purple-700">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Ask AI
                  </Button>
                </div>
                {aiResponse && (
                  <div className="mt-3 p-3 bg-white rounded-lg border">
                    <p className="text-sm text-slate-700">{aiResponse}</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.total_candidates || 0}</div>
              <p className="text-xs text-muted-foreground">
                {stats?.completed_profiles || 0} complete profiles
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Scorers</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats?.high_scorers || 0}
              </div>
              <p className="text-xs text-muted-foreground">AI Score ≥ 80</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resumes</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {stats?.with_resumes || 0}
              </div>
              <p className="text-xs text-muted-foreground">Ready for review</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {stats?.average_score || 0}
              </div>
              <p className="text-xs text-muted-foreground">Out of 100</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Diversity Score</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${
                (biasAnalysis?.diversity_score || 0) >= 80 ? 'text-green-600' :
                (biasAnalysis?.diversity_score || 0) >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {biasAnalysis?.diversity_score || 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                {biasLoading ? 'Analyzing...' : 'Bias detection'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Bias Alerts */}
        {biasAnalysis?.alerts && biasAnalysis.alerts.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">🚨 Diversity Alerts</h3>
            <div className="grid gap-4">
              {biasAnalysis.alerts.map((alert) => (
                <Alert key={alert.id} className={getBiasAlertColor(alert.severity)}>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{alert.type.toUpperCase()} BIAS DETECTED</p>
                        <p className="text-sm">{alert.message}</p>
                        <div className="mt-2">
                          <details className="text-sm">
                            <summary className="cursor-pointer hover:underline">View Recommendations</summary>
                            <ul className="mt-2 ml-4 space-y-1">
                              {alert.recommendations.map((rec, idx) => (
                                <li key={idx} className="list-disc">{rec}</li>
                              ))}
                            </ul>
                          </details>
                        </div>
                      </div>
                      <Badge variant="outline" className={
                        alert.severity === 'high' ? 'border-red-500 text-red-700' :
                        alert.severity === 'medium' ? 'border-yellow-500 text-yellow-700' :
                        'border-blue-500 text-blue-700'
                      }>
                        {alert.severity}
                      </Badge>
                    </div>
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </div>
        )}

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="candidates">Candidates</TabsTrigger>
            <TabsTrigger value="diversity">Diversity Analysis</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="candidates" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Candidate Search & Filter</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="Search by name, email, or skills..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={scoreFilter === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setScoreFilter("all")}
                    >
                      All
                    </Button>
                    <Button
                      variant={scoreFilter === "high" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setScoreFilter("high")}
                    >
                      High (80+)
                    </Button>
                    <Button
                      variant={scoreFilter === "medium" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setScoreFilter("medium")}
                    >
                      Medium (50-79)
                    </Button>
                    <Button
                      variant={scoreFilter === "low" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setScoreFilter("low")}
                    >
                      Low (&lt;50)
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Candidates List */}
            <Card>
              <CardHeader>
                <CardTitle>Candidates ({filteredCandidates.length})</CardTitle>
                <CardDescription>Enhanced with AI evaluations and bias detection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="border rounded-lg p-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4">
                            <div className="flex-1">
                              <h3 className="font-semibold text-slate-900">
                                {candidate.full_name || "Name not provided"}
                              </h3>
                              <div className="flex items-center space-x-4 text-sm text-slate-600 mt-1">
                                <span className="flex items-center">
                                  <Mail className="w-3 h-3 mr-1" />
                                  {candidate.email}
                                </span>
                                {candidate.phone && (
                                  <span className="flex items-center">
                                    <Phone className="w-3 h-3 mr-1" />
                                    {candidate.phone}
                                  </span>
                                )}
                                {candidate.location && (
                                  <span className="flex items-center">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    {candidate.location}
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            <div className="text-center">
                              <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreColor(candidate.ai_score)}`}>
                                🤖 {candidate.ai_score}/100
                              </div>
                              {candidate.latest_evaluation && (
                                <div className="text-xs text-slate-500 mt-1">
                                  Confidence: {candidate.latest_evaluation.confidence_level}%
                                </div>
                              )}
                              <p className="text-xs text-slate-500 mt-1">
                                {candidate.experience_years} years exp.
                              </p>
                            </div>
                          </div>

                          {/* Skills */}
                          {candidate.skills.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {candidate.skills.slice(0, 6).map((skill, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                              {candidate.skills.length > 6 && (
                                <Badge variant="outline" className="text-xs">
                                  +{candidate.skills.length - 6} more
                                </Badge>
                              )}
                            </div>
                          )}

                          {/* AI Evaluation Details */}
                          {candidate.latest_evaluation && (
                            <div className="grid grid-cols-4 gap-2 mt-3 p-2 bg-slate-100 rounded text-xs">
                              <div>Tech: {candidate.latest_evaluation.technical_score}/100</div>
                              <div>Exp: {candidate.latest_evaluation.experience_score}/100</div>
                              <div>Culture: {candidate.latest_evaluation.cultural_fit_score}/100</div>
                              <div>Overall: {candidate.latest_evaluation.overall_score}/100</div>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewCandidate(candidate)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          
                          {candidate.resume_url && candidate.resume_filename && (
                            <Button
                              size="sm"
                              onClick={() => handleDownloadResume(candidate.id, candidate.resume_filename!)}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Resume
                            </Button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pt-3 border-t">
                        <div className="flex space-x-4">
                          <span>Registered: {formatDate(candidate.user_created_at)}</span>
                          {candidate.resume_upload_date && (
                            <span>Resume: {formatDate(candidate.resume_upload_date)}</span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          {candidate.profile_completed ? (
                            <Badge variant="default" className="text-xs">Complete</Badge>
                          ) : (
                            <Badge variant="secondary" className="text-xs">Incomplete</Badge>
                          )}
                          {candidate.resume_url && (
                            <Badge variant="outline" className="text-xs">
                              {formatFileSize(candidate.file_size)}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {filteredCandidates.length === 0 && (
                    <div className="text-center py-8">
                      <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-600">No candidates found matching your criteria</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="diversity" className="space-y-6">
            {biasAnalysis ? (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="w-5 h-5 mr-2" />
                      Diversity & Bias Analysis
                    </CardTitle>
                    <CardDescription>
                      AI-powered analysis of your candidate pool for potential bias and diversity metrics
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Gender Analysis */}
                      <Card className="border-2">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Gender Balance</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Female:</span>
                              <span>{Math.round((biasAnalysis.detailed_analysis.gender.ratios?.female_ratio || 0) * 100)}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Male:</span>
                              <span>{Math.round((biasAnalysis.detailed_analysis.gender.ratios?.male_ratio || 0) * 100)}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Unknown:</span>
                              <span>{Math.round((biasAnalysis.detailed_analysis.gender.ratios?.unknown_ratio || 0) * 100)}%</span>
                            </div>
                            {biasAnalysis.detailed_analysis.gender.bias_detected && (
                              <Badge variant="destructive" className="w-full justify-center mt-2">
                                Bias Detected
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                      </Card>

                      {/* University Diversity */}
                      <Card className="border-2">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">University Diversity</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Unique Institutions:</span>
                              <span>{biasAnalysis.detailed_analysis.university.unique_institutions || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Diversity Score:</span>
                              <span>{biasAnalysis.detailed_analysis.university.tier_ratios?.diversity_score || 0}/100</span>
                            </div>
                            {biasAnalysis.detailed_analysis.university.bias_detected && (
                              <Badge variant="destructive" className="w-full justify-center mt-2">
                                Low Diversity
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Experience Balance */}
                      <Card className="border-2">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Experience Distribution</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Avg Years:</span>
                              <span>{biasAnalysis.detailed_analysis.experience.metrics?.average_years || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Junior/Entry:</span>
                              <span>{Math.round((biasAnalysis.detailed_analysis.experience.metrics?.entry_junior_ratio || 0) * 100)}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Senior/Exec:</span>
                              <span>{Math.round((biasAnalysis.detailed_analysis.experience.metrics?.senior_exec_ratio || 0) * 100)}%</span>
                            </div>
                            {biasAnalysis.detailed_analysis.experience.bias_detected && (
                              <Badge variant="destructive" className="w-full justify-center mt-2">
                                Imbalanced
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle>AI Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {biasAnalysis.priority_recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Target className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p>Running bias analysis...</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  AI-Powered Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">🎯 Hiring Recommendations</h4>
                    <p className="text-sm text-slate-600">
                      Based on AI analysis, focus on candidates with scores above 75. 
                      Top skills in demand: {
                        Object.entries(
                          candidates.flatMap(c => c.skills).reduce((acc, skill) => {
                            acc[skill] = (acc[skill] || 0) + 1;
                            return acc;
                          }, {} as Record<string, number>)
                        )
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 3)
                        .map(([skill]) => skill)
                        .join(', ')
                      }
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">📊 Pool Quality Analysis</h4>
                    <p className="text-sm text-slate-600">
                      Your candidate pool shows {stats?.high_scorers && stats.total_candidates ? 
                        `${Math.round((stats.high_scorers / stats.total_candidates) * 100)}% high-quality candidates` :
                        'good potential'
                      }. 
                      Average experience level is {candidates.length > 0 ? 
                        Math.round(candidates.reduce((sum, c) => sum + c.experience_years, 0) / candidates.length) : 0
                      } years.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">⚡ Quick Actions</h4>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        Schedule Top Interviews
                      </Button>
                      <Button size="sm" variant="outline">
                        Send Engagement Emails
                      </Button>
                      <Button size="sm" variant="outline">
                        Export Candidate Report
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Candidate Detail Modal */}
        {showModal && selectedCandidate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-3xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold">
                    {selectedCandidate.full_name || "Candidate Details"}
                  </h2>
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${getScoreColor(selectedCandidate.ai_score)} mt-2`}>
                    AI Score: {selectedCandidate.ai_score}/100
                  </div>
                </div>
                <Button variant="ghost" onClick={() => setShowModal(false)}>
                  ×
                </Button>
              </div>

              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Email</label>
                    <p className="text-slate-900">{selectedCandidate.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Phone</label>
                    <p className="text-slate-900">{selectedCandidate.phone || "Not provided"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Location</label>
                    <p className="text-slate-900">{selectedCandidate.location || "Not provided"}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Experience</label>
                    <p className="text-slate-900">{selectedCandidate.experience_years} years</p>
                  </div>
                </div>

                {/* Skills */}
                {selectedCandidate.skills.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-slate-700">Skills</label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedCandidate.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Evaluation Breakdown */}
                {selectedCandidate.latest_evaluation && (
                  <div>
                    <label className="text-sm font-medium text-slate-700">AI Evaluation Breakdown</label>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div className="p-3 border rounded">
                        <div className="text-sm text-slate-600">Technical Skills</div>
                        <div className="text-lg font-bold">{selectedCandidate.latest_evaluation.technical_score}/100</div>
                      </div>
                      <div className="p-3 border rounded">
                        <div className="text-sm text-slate-600">Experience Match</div>
                        <div className="text-lg font-bold">{selectedCandidate.latest_evaluation.experience_score}/100</div>
                      </div>
                      <div className="p-3 border rounded">
                        <div className="text-sm text-slate-600">Cultural Fit</div>
                        <div className="text-lg font-bold">{selectedCandidate.latest_evaluation.cultural_fit_score}/100</div>
                      </div>
                      <div className="p-3 border rounded">
                        <div className="text-sm text-slate-600">Confidence</div>
                        <div className="text-lg font-bold">{selectedCandidate.latest_evaluation.confidence_level}%</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* LinkedIn */}
                {selectedCandidate.linkedin_url && (
                  <div>
                    <label className="text-sm font-medium text-slate-700">LinkedIn</label>
                    <a 
                      href={selectedCandidate.linkedin_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline block mt-1"
                    >
                      {selectedCandidate.linkedin_url}
                    </a>
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-2 pt-4 border-t">
                  {selectedCandidate.resume_url && selectedCandidate.resume_filename && (
                    <Button
                      onClick={() => handleDownloadResume(selectedCandidate.id, selectedCandidate.resume_filename!)}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Resume
                    </Button>
                  )}
                  <Button variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Interview
                  </Button>
                  <Button variant="outline" onClick={() => setShowModal(false)}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function RecruiterDashboard() {
  return (
    <ProtectedRoute allowedRoles={["recruiter"]}>
      <RecruiterDashboardContent />
    </ProtectedRoute>
  );
}
