// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { Brain, Building, User, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";

// const loginSchema = z.object({
//   email: z.string().email("Please enter a valid email address"),
//   password: z.string().min(8, "Password must be at least 8 characters"),
//   role: z.enum(["recruiter", "candidate"]),
// });

// type LoginForm = z.infer<typeof loginSchema>;

// export default function LoginPage() {
//   const router = useRouter();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue,
//     watch
//   } = useForm<LoginForm>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       role: "recruiter"
//     }
//   });

//   const selectedRole = watch("role");

//   const onSubmit = async (data: LoginForm) => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const response = await fetch("http://localhost:8001/api/v1/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           email: data.email,
//           password: data.password,
//           role: data.role,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Invalid email or password");
//       }

//       const result = await response.json();
      
//       localStorage.setItem("access_token", result.access_token);
//       localStorage.setItem("user_role", data.role);
      
//       if (data.role === "recruiter") {
//         router.push("/recruiter/dashboard");
//       } else {
//         router.push("/candidate/dashboard");
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Login failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800" style={{ backgroundColor: '#0F172A' }}>
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-10">
//         <div 
//           className="absolute inset-0" 
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F59E0B' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
//           }}
//         ></div>
//       </div>
      
//       <div className="relative flex min-h-screen">
//         {/* Left Side - Branding */}
//         <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12" style={{ color: '#F1F5F9' }}>
//           <div className="max-w-lg">
//             {/* Logo */}
//             <div className="flex items-center space-x-3 mb-8">
//               <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" 
//                    style={{ backgroundColor: '#F59E0B' }}>
//                 <Brain className="w-7 h-7 text-white" />
//               </div>
//               <h1 className="text-3xl font-bold" style={{ color: '#F59E0B' }}>
//                 RecruitAI
//               </h1>
//             </div>

//             {/* Main Heading */}
//             <h2 className="text-5xl font-bold leading-tight mb-6" style={{ color: '#F1F5F9' }}>
//               AI-Powered
//               <br />
//               <span style={{ color: '#F59E0B' }}>
//                 Recruitment
//               </span>
//             </h2>

//             <p className="text-xl mb-8 leading-relaxed" style={{ color: '#6B7280' }}>
//               Transform your hiring process with intelligent candidate matching, 
//               bias detection, and seamless collaboration between humans and AI.
//             </p>

//             {/* Features */}
//             <div className="space-y-4">
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5" style={{ color: '#F59E0B' }} />
//                 <span style={{ color: '#6B7280' }}>50% faster time-to-hire</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5" style={{ color: '#F59E0B' }} />
//                 <span style={{ color: '#6B7280' }}>AI-powered bias detection</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5" style={{ color: '#F59E0B' }} />
//                 <span style={{ color: '#6B7280' }}>Intelligent candidate scoring</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Login Form */}
//         <div className="flex-1 lg:w-1/2 flex items-center justify-center px-6 py-12">
//           <Card className="w-full max-w-md backdrop-blur-sm border-0 shadow-2xl" 
//                 style={{ backgroundColor: '#F1F5F9' }}>
//             <CardHeader className="space-y-4 text-center">
//               <div className="flex justify-center lg:hidden">
//                 <div className="w-10 h-10 rounded-xl flex items-center justify-center" 
//                      style={{ backgroundColor: '#F59E0B' }}>
//                   <Brain className="w-6 h-6 text-white" />
//                 </div>
//               </div>
//               <CardTitle className="text-2xl font-bold" style={{ color: '#0F172A' }}>
//                 Welcome back
//               </CardTitle>
//               <CardDescription style={{ color: '#6B7280' }}>
//                 Sign in to your RecruitAI account
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               {/* Role Selection */}
//               <Tabs 
//                 value={selectedRole} 
//                 onValueChange={(value) => setValue("role", value as "recruiter" | "candidate")}
//                 className="w-full"
//               >
//                 <TabsList className="grid w-full grid-cols-2 h-11" 
//                           style={{ backgroundColor: '#6B7280' }}>
//                   <TabsTrigger 
//                     value="recruiter" 
//                     className="flex items-center space-x-2 data-[state=active]:bg-amber-500 data-[state=active]:text-white"
//                     style={{ color: '#F1F5F9' }}
//                   >
//                     <Building className="w-4 h-4" />
//                     <span>Recruiter</span>
//                   </TabsTrigger>
//                   <TabsTrigger 
//                     value="candidate" 
//                     className="flex items-center space-x-2 data-[state=active]:bg-amber-500 data-[state=active]:text-white"
//                     style={{ color: '#F1F5F9' }}
//                   >
//                     <User className="w-4 h-4" />
//                     <span>Candidate</span>
//                   </TabsTrigger>
//                 </TabsList>
//               </Tabs>

//               {/* Login Form */}
//               <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 {/* Email Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="text-sm font-medium" style={{ color: '#0F172A' }}>
//                     Email address
//                   </Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
//                           style={{ color: '#6B7280' }} />
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="Enter your email"
//                       className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
//                       style={{ 
//                         backgroundColor: '#F1F5F9',
//                         borderColor: '#6B7280',
//                         color: '#0F172A'
//                       }}
//                       {...register("email")}
//                     />
//                   </div>
//                   {errors.email && (
//                     <p className="text-sm text-red-600">{errors.email.message}</p>
//                   )}
//                 </div>

//                 {/* Password Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="password" className="text-sm font-medium" style={{ color: '#0F172A' }}>
//                     Password
//                   </Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
//                           style={{ color: '#6B7280' }} />
//                     <Input
//                       id="password"
//                       type="password"
//                       placeholder="Enter your password"
//                       className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
//                       style={{ 
//                         backgroundColor: '#F1F5F9',
//                         borderColor: '#6B7280',
//                         color: '#0F172A'
//                       }}
//                       {...register("password")}
//                     />
//                   </div>
//                   {errors.password && (
//                     <p className="text-sm text-red-600">{errors.password.message}</p>
//                   )}
//                 </div>

//                 {/* Error Alert */}
//                 {error && (
//                   <Alert className="border-red-200 bg-red-50">
//                     <AlertDescription className="text-red-700">
//                       {error}
//                     </AlertDescription>
//                   </Alert>
//                 )}

//                 {/* Submit Button */}
//                 <Button
//                   type="submit"
//                   disabled={isLoading}
//                   className="w-full h-11 text-white flex items-center justify-center space-x-2 hover:opacity-90 transition-all"
//                   style={{ 
//                     backgroundColor: '#F59E0B',
//                     border: 'none'
//                   }}
//                 >
//                   {isLoading ? (
//                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                   ) : (
//                     <>
//                       <span>Sign in</span>
//                       <ArrowRight className="w-4 h-4" />
//                     </>
//                   )}
//                 </Button>
//               </form>

//               {/* Footer Links */}
//               <div className="text-center space-y-2">
//                 <button className="text-sm font-medium hover:opacity-80 transition-colors" 
//                         style={{ color: '#F59E0B' }}>
//                   Forgot your password?
//                 </button>
//                 <p className="text-sm" style={{ color: '#6B7280' }}>
//                   Don't have an account?{" "}
//                   <button 
//                     onClick={() => router.push("/register")}
//                     className="font-medium hover:opacity-80 transition-colors"
//                     style={{ color: '#F59E0B' }}
//                   >
//                     Sign up
//                   </button>
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }



// 'use client'

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { Brain, Building, User, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
// import { authService } from "@/lib/auth";

// const loginSchema = z.object({
//   email: z.string().email("Please enter a valid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
//   role: z.enum(["recruiter", "candidate"]),
// });

// type LoginForm = z.infer<typeof loginSchema>;

// export default function LoginPage() {
//   const router = useRouter();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue,
//     watch
//   } = useForm<LoginForm>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       role: "candidate"
//     }
//   });

//   const selectedRole = watch("role");

//   const onSubmit = async (data: LoginForm) => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       // ✅ Use authService instead of direct fetch
//       const result = await authService.login({
//         email: data.email,
//         password: data.password
//       });
      
//       // Store tokens
//       localStorage.setItem("access_token", result.access_token);
//       localStorage.setItem("user_role", data.role);
      
//       // Redirect based on role
//       if (data.role === "recruiter") {
//         router.push("/recruiter/dashboard");
//       } else {
//         router.push("/candidate/dashboard");
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Login failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-20">
//         <div 
//           className="absolute inset-0" 
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
//           }}
//         ></div>
//       </div>
      
//       <div className="relative flex min-h-screen">
//         {/* Left Side - Branding */}
//         <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 text-white">
//           <div className="max-w-lg">
//             {/* Logo */}
//             <div className="flex items-center space-x-3 mb-8">
//               <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Brain className="w-7 h-7 text-white" />
//               </div>
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 RecruitAI
//               </h1>
//             </div>
            
//             {/* Main Heading */}
//             <h2 className="text-5xl font-bold leading-tight mb-6">
//               AI-Powered
//               <br />
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 Recruitment
//               </span>
//             </h2>
            
//             <p className="text-xl text-slate-300 mb-8 leading-relaxed">
//               Transform your hiring process with intelligent candidate matching, 
//               bias detection, and seamless collaboration between humans and AI.
//             </p>
            
//             {/* Features */}
//             <div className="space-y-4">
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-purple-400" />
//                 <span className="text-slate-300">50% faster time-to-hire</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-blue-400" />
//                 <span className="text-slate-300">AI-powered bias detection</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-purple-400" />
//                 <span className="text-slate-300">Intelligent candidate scoring</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Login Form */}
//         <div className="flex-1 lg:w-1/2 flex items-center justify-center px-6 py-12">
//           <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
//             <CardHeader className="space-y-4 text-center">
//               <div className="flex justify-center lg:hidden">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                   <Brain className="w-6 h-6 text-white" />
//                 </div>
//               </div>
//               <CardTitle className="text-2xl font-bold text-slate-900">
//                 Welcome back
//               </CardTitle>
//               <CardDescription className="text-slate-600">
//                 Sign in to your RecruitAI account
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               {/* Role Selection */}
//               <Tabs 
//                 value={selectedRole} 
//                 onValueChange={(value) => setValue("role", value as "recruiter" | "candidate")}
//                 className="w-full"
//               >
//                 <TabsList className="grid w-full grid-cols-2 h-11">
//                   <TabsTrigger value="candidate" className="flex items-center space-x-2">
//                     <User className="w-4 h-4" />
//                     <span>Candidate</span>
//                   </TabsTrigger>
//                   <TabsTrigger value="recruiter" className="flex items-center space-x-2">
//                     <Building className="w-4 h-4" />
//                     <span>Recruiter</span>
//                   </TabsTrigger>
//                 </TabsList>
//               </Tabs>

//               {/* Login Form */}
//               <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 {/* Email Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="text-sm font-medium text-slate-700">
//                     Email address
//                   </Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="Enter your email"
//                       className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                       {...register("email")}
//                     />
//                   </div>
//                   {errors.email && (
//                     <p className="text-sm text-red-600">{errors.email.message}</p>
//                   )}
//                 </div>

//                 {/* Password Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="password" className="text-sm font-medium text-slate-700">
//                     Password
//                   </Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                     <Input
//                       id="password"
//                       type="password"
//                       placeholder="Enter your password"
//                       className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                       {...register("password")}
//                     />
//                   </div>
//                   {errors.password && (
//                     <p className="text-sm text-red-600">{errors.password.message}</p>
//                   )}
//                 </div>

//                 {/* Error Alert */}
//                 {error && (
//                   <Alert className="border-red-200 bg-red-50">
//                     <AlertDescription className="text-red-700">
//                       {error}
//                     </AlertDescription>
//                   </Alert>
//                 )}

//                 {/* Submit Button */}
//                 <Button
//                   type="submit"
//                   disabled={isLoading}
//                   className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white flex items-center justify-center space-x-2"
//                 >
//                   {isLoading ? (
//                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                   ) : (
//                     <>
//                       <span>Sign in</span>
//                       <ArrowRight className="w-4 h-4" />
//                     </>
//                   )}
//                 </Button>
//               </form>

//               {/* Footer Links */}
//               <div className="text-center space-y-2">
//                 <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
//                   Forgot your password?
//                 </button>
//                 <p className="text-sm text-slate-600">
//                   Don't have an account?{" "}
//                   <button 
//                     onClick={() => router.push("/register")}
//                     className="text-purple-600 hover:text-purple-700 font-medium"
//                   >
//                     Sign up
//                   </button>
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }




// 'use client'

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { Brain, Building, User, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
// import { useAuthContext } from "@/contexts/AuthContext";

// const loginSchema = z.object({
//   email: z.string().email("Please enter a valid email address"),
//   password: z.string().min(1, "Password is required"),
//   role: z.enum(["recruiter", "candidate"]),
// });

// type LoginForm = z.infer<typeof loginSchema>;

// export default function LoginPage() {
//   const router = useRouter();
//   const { login, isAuthenticated, loading: authLoading } = useAuthContext();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue,
//     watch
//   } = useForm<LoginForm>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       role: "candidate"
//     }
//   });

//   const selectedRole = watch("role");

//   // Redirect if already authenticated
//   useEffect(() => {
//     if (!authLoading && isAuthenticated) {
//       router.push('/candidate/dashboard');
//     }
//   }, [isAuthenticated, authLoading, router]);

//   const onSubmit = async (data: LoginForm) => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const result = await login(data.email, data.password);
      
//       if (result.success) {
//         // Store user role
//         if (typeof window !== 'undefined') {
//           localStorage.setItem("user_role", data.role);
//         }
        
//         // Redirect based on role
//         if (data.role === "recruiter") {
//           router.push("/recruiter/dashboard");
//         } else {
//           router.push("/candidate/dashboard");
//         }
//       } else {
//         setError(result.error || "Login failed");
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Login failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Show loading while checking auth
//   if (authLoading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-white">Checking authentication...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-20">
//         <div 
//           className="absolute inset-0" 
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
//           }}
//         ></div>
//       </div>
      
//       <div className="relative flex min-h-screen">
//         {/* Left Side - Branding */}
//         <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 text-white">
//           <div className="max-w-lg">
//             {/* Logo */}
//             <div className="flex items-center space-x-3 mb-8">
//               <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Brain className="w-7 h-7 text-white" />
//               </div>
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 RecruitAI
//               </h1>
//             </div>
            
//             {/* Main Heading */}
//             <h2 className="text-5xl font-bold leading-tight mb-6">
//               AI-Powered
//               <br />
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 Recruitment
//               </span>
//             </h2>
            
//             <p className="text-xl text-slate-300 mb-8 leading-relaxed">
//               Transform your hiring process with intelligent candidate matching, 
//               bias detection, and seamless collaboration between humans and AI.
//             </p>
            
//             {/* Features */}
//             <div className="space-y-4">
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-purple-400" />
//                 <span className="text-slate-300">50% faster time-to-hire</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-blue-400" />
//                 <span className="text-slate-300">AI-powered bias detection</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-purple-400" />
//                 <span className="text-slate-300">Intelligent candidate scoring</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Login Form */}
//         <div className="flex-1 lg:w-1/2 flex items-center justify-center px-6 py-12">
//           <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
//             <CardHeader className="space-y-4 text-center">
//               <div className="flex justify-center lg:hidden">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                   <Brain className="w-6 h-6 text-white" />
//                 </div>
//               </div>
//               <CardTitle className="text-2xl font-bold text-slate-900">
//                 Welcome back
//               </CardTitle>
//               <CardDescription className="text-slate-600">
//                 Sign in to your RecruitAI account
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               {/* Role Selection */}
//               <Tabs 
//                 value={selectedRole} 
//                 onValueChange={(value) => setValue("role", value as "recruiter" | "candidate")}
//                 className="w-full"
//               >
//                 <TabsList className="grid w-full grid-cols-2 h-11">
//                   <TabsTrigger value="candidate" className="flex items-center space-x-2">
//                     <User className="w-4 h-4" />
//                     <span>Candidate</span>
//                   </TabsTrigger>
//                   <TabsTrigger value="recruiter" className="flex items-center space-x-2">
//                     <Building className="w-4 h-4" />
//                     <span>Recruiter</span>
//                   </TabsTrigger>
//                 </TabsList>
//               </Tabs>

//               {/* Login Form */}
//               <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 {/* Email Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="text-sm font-medium text-slate-700">
//                     Email address
//                   </Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="Enter your email"
//                       className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                       {...register("email")}
//                     />
//                   </div>
//                   {errors.email && (
//                     <p className="text-sm text-red-600">{errors.email.message}</p>
//                   )}
//                 </div>

//                 {/* Password Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="password" className="text-sm font-medium text-slate-700">
//                     Password
//                   </Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                     <Input
//                       id="password"
//                       type="password"
//                       placeholder="Enter your password"
//                       className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                       {...register("password")}
//                     />
//                   </div>
//                   {errors.password && (
//                     <p className="text-sm text-red-600">{errors.password.message}</p>
//                   )}
//                 </div>

//                 {/* Error Alert */}
//                 {error && (
//                   <Alert className="border-red-200 bg-red-50">
//                     <AlertDescription className="text-red-700">
//                       {error}
//                     </AlertDescription>
//                   </Alert>
//                 )}

//                 {/* Submit Button */}
//                 <Button
//                   type="submit"
//                   disabled={isLoading}
//                   className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white flex items-center justify-center space-x-2"
//                 >
//                   {isLoading ? (
//                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                   ) : (
//                     <>
//                       <span>Sign in</span>
//                       <ArrowRight className="w-4 h-4" />
//                     </>
//                   )}
//                 </Button>
//               </form>

//               {/* Footer Links */}
//               <div className="text-center space-y-2">
//                 <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
//                   Forgot your password?
//                 </button>
//                 <p className="text-sm text-slate-600">
//                   Don't have an account?{" "}
//                   <button 
//                     onClick={() => router.push("/register")}
//                     className="text-purple-600 hover:text-purple-700 font-medium"
//                   >
//                     Sign up
//                   </button>
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }




// 'use client'

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { Brain, Building, User, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
// import { useAuthContext } from "@/contexts/AuthContext";

// const loginSchema = z.object({
//   email: z.string().email("Please enter a valid email address"),
//   password: z.string().min(1, "Password is required"),
//   role: z.enum(["recruiter", "candidate"]),
// });

// type LoginForm = z.infer<typeof loginSchema>;

// export default function LoginPage() {
//   const router = useRouter();
//   const { login, isAuthenticated, loading: authLoading, user } = useAuthContext();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue,
//     watch
//   } = useForm<LoginForm>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       role: "candidate"
//     }
//   });

//   const selectedRole = watch("role");

//   // Check if already logged in
//   useEffect(() => {
//     if (!authLoading && isAuthenticated && user) {
//       // User is already logged in, redirect to appropriate dashboard
//       if (user.role === 'recruiter') {
//         router.push('/recruiter/dashboard');
//       } else {
//         router.push('/candidate/dashboard');
//       }
//     }
//   }, [authLoading, isAuthenticated, user, router]);

//   const onSubmit = async (data: LoginForm) => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const result = await login(data.email, data.password);
      
//       if (result.success) {
//         // Store user role for routing
//         localStorage.setItem("user_role", data.role);
        
//         // Redirect based on selected role
//         if (data.role === "recruiter") {
//           router.push("/recruiter/dashboard");
//         } else {
//           router.push("/candidate/dashboard");
//         }
//       } else {
//         setError(result.error || 'Login failed');
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Login failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Show loading if auth is still initializing
//   if (authLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//         <div className="text-center text-white">
//           <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p>Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//       <div className="absolute inset-0 opacity-20">
//         <div 
//           className="absolute inset-0" 
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
//           }}
//         ></div>
//       </div>
      
//       <div className="relative flex min-h-screen">
//         {/* Left Side - Branding */}
//         <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 text-white">
//           <div className="max-w-lg">
//             <div className="flex items-center space-x-3 mb-8">
//               <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Brain className="w-7 h-7 text-white" />
//               </div>
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 RecruitAI
//               </h1>
//             </div>
            
//             <h2 className="text-5xl font-bold leading-tight mb-6">
//               AI-Powered
//               <br />
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 Recruitment
//               </span>
//             </h2>
            
//             <p className="text-xl text-slate-300 mb-8 leading-relaxed">
//               Transform your hiring process with intelligent candidate matching, 
//               bias detection, and seamless collaboration between humans and AI.
//             </p>
            
//             <div className="space-y-4">
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-purple-400" />
//                 <span className="text-slate-300">50% faster time-to-hire</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-blue-400" />
//                 <span className="text-slate-300">AI-powered bias detection</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5 text-purple-400" />
//                 <span className="text-slate-300">Intelligent candidate scoring</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Login Form */}
//         <div className="flex-1 lg:w-1/2 flex items-center justify-center px-6 py-12">
//           <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
//             <CardHeader className="space-y-4 text-center">
//               <div className="flex justify-center lg:hidden">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                   <Brain className="w-6 h-6 text-white" />
//                 </div>
//               </div>
//               <CardTitle className="text-2xl font-bold text-slate-900">
//                 Welcome back
//               </CardTitle>
//               <CardDescription className="text-slate-600">
//                 Sign in to your RecruitAI account
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               <Tabs 
//                 value={selectedRole} 
//                 onValueChange={(value) => setValue("role", value as "recruiter" | "candidate")}
//                 className="w-full"
//               >
//                 <TabsList className="grid w-full grid-cols-2 h-11">
//                   <TabsTrigger value="candidate" className="flex items-center space-x-2">
//                     <User className="w-4 h-4" />
//                     <span>Candidate</span>
//                   </TabsTrigger>
//                   <TabsTrigger value="recruiter" className="flex items-center space-x-2">
//                     <Building className="w-4 h-4" />
//                     <span>Recruiter</span>
//                   </TabsTrigger>
//                 </TabsList>
//               </Tabs>

//               <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="text-sm font-medium text-slate-700">
//                     Email address
//                   </Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="Enter your email"
//                       className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                       {...register("email")}
//                     />
//                   </div>
//                   {errors.email && (
//                     <p className="text-sm text-red-600">{errors.email.message}</p>
//                   )}
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="password" className="text-sm font-medium text-slate-700">
//                     Password
//                   </Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                     <Input
//                       id="password"
//                       type="password"
//                       placeholder="Enter your password"
//                       className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                       {...register("password")}
//                     />
//                   </div>
//                   {errors.password && (
//                     <p className="text-sm text-red-600">{errors.password.message}</p>
//                   )}
//                 </div>

//                 {error && (
//                   <Alert className="border-red-200 bg-red-50">
//                     <AlertDescription className="text-red-700">
//                       {error}
//                     </AlertDescription>
//                   </Alert>
//                 )}

//                 <Button
//                   type="submit"
//                   disabled={isLoading}
//                   className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white flex items-center justify-center space-x-2"
//                 >
//                   {isLoading ? (
//                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                   ) : (
//                     <>
//                       <span>Sign in</span>
//                       <ArrowRight className="w-4 h-4" />
//                     </>
//                   )}
//                 </Button>
//               </form>

//               <div className="text-center space-y-2">
//                 <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
//                   Forgot your password?
//                 </button>
//                 <p className="text-sm text-slate-600">
//                   Don't have an account?{" "}
//                   <button 
//                     onClick={() => router.push("/register")}
//                     className="text-purple-600 hover:text-purple-700 font-medium"
//                   >
//                     Sign up
//                   </button>
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }



'use client'

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Brain, Building, User, Mail, Lock, ArrowRight, CheckCircle, Users, TrendingUp, Zap } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  role: z.enum(["recruiter", "candidate"]),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: "candidate"
    }
  });

  const selectedRole = watch("role");

  // Check if already logged in
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      const userRole = localStorage.getItem('user_role');
      if (userRole === 'recruiter') {
        router.push('/recruiter/dashboard');
      } else {
        router.push('/candidate/dashboard');
      }
    }
  }, [router]);

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8001'}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password
        }),
      });

      if (response.ok) {
        const result = await response.json();
        
        // Store tokens and user data
        localStorage.setItem("access_token", result.access_token);
        localStorage.setItem("user_role", data.role);
        localStorage.setItem("user_email", data.email);
        
        // Redirect based on role
        if (data.role === "recruiter") {
          router.push("/recruiter/dashboard");
        } else {
          router.push("/candidate/dashboard");
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-100">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="relative flex min-h-screen">
        {/* Left Side - Enhanced Branding */}
        <div className="hidden lg:flex lg:w-3/5 flex-col justify-center px-16 relative">
          <div className="max-w-2xl">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-3 mb-12">
              <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  RecruitAI
                </h1>
                <p className="text-sm text-gray-500 font-medium">Intelligent Recruitment Platform</p>
              </div>
            </div>
            
            {/* Main Headline */}
            <div className="mb-8">
              <h2 className="text-6xl font-bold text-gray-900 leading-tight mb-6">
                Transform your
                <br />
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
                  hiring process
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Harness the power of AI to find, evaluate, and hire the best talent faster than ever before.
              </p>
            </div>
            
            {/* Feature highlights */}
            <div className="space-y-4 mb-12">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-700 text-lg">50% faster time-to-hire</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700 text-lg">AI-powered bias detection</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-gray-700 text-lg">Intelligent candidate scoring</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600">10k+</div>
                <div className="text-sm text-gray-500 font-medium">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">500k+</div>
                <div className="text-sm text-gray-500 font-medium">Candidates</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600">95%</div>
                <div className="text-sm text-gray-500 font-medium">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex-1 lg:w-2/5 flex items-center justify-center px-8 py-12">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <div className="flex justify-center mb-8 lg:hidden">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="w-7 h-7 text-white" />
              </div>
            </div>

            <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-xl shadow-indigo-100/50">
              <CardHeader className="space-y-4 text-center pb-8">
                <CardTitle className="text-3xl font-bold text-gray-900">
                  Welcome back
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Sign in to continue your journey
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Enhanced Role Selection */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700">I am a:</Label>
                  <Tabs 
                    value={selectedRole} 
                    onValueChange={(value) => setValue("role", value as "recruiter" | "candidate")}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2 h-12 bg-gray-100 rounded-xl p-1">
                      <TabsTrigger 
                        value="candidate" 
                        className="flex items-center space-x-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-200"
                      >
                        <User className="w-4 h-4" />
                        <span className="font-medium">Candidate</span>
                      </TabsTrigger>
                      <TabsTrigger 
                        value="recruiter" 
                        className="flex items-center space-x-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-200"
                      >
                        <Building className="w-4 h-4" />
                        <span className="font-medium">Recruiter</span>
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="name@company.com"
                        className="pl-11 h-12 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 rounded-lg text-gray-900 placeholder:text-gray-400"
                        {...register("email")}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-600 flex items-center mt-1">
                        <span className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center mr-2">
                          <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                        </span>
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        className="pl-11 h-12 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 rounded-lg text-gray-900 placeholder:text-gray-400"
                        {...register("password")}
                      />
                    </div>
                    {errors.password && (
                      <p className="text-sm text-red-600 flex items-center mt-1">
                        <span className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center mr-2">
                          <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                        </span>
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Error Alert */}
                  {error && (
                    <Alert className="border-red-200 bg-red-50 rounded-lg">
                      <AlertDescription className="text-red-700 font-medium">
                        {error}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Sign in</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>

                {/* Footer Links */}
                <div className="text-center space-y-4 pt-2">
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium hover:underline">
                    Forgot your password?
                  </button>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500">or</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Don't have an account?{" "}
                    <button 
                      onClick={() => router.push("/register")}
                      className="text-indigo-600 hover:text-indigo-700 font-semibold hover:underline"
                    >
                      Sign up for free
                    </button>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
