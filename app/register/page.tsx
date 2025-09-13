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
// import { Brain, Building, User, Mail, Lock, UserPlus, Sparkles } from "lucide-react";

// const registerSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Please enter a valid email address"),
//   password: z.string().min(8, "Password must be at least 8 characters"),
//   confirmPassword: z.string(),
//   role: z.enum(["recruiter", "candidate"]),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ["confirmPassword"],
// });

// type RegisterForm = z.infer<typeof registerSchema>;

// export default function RegisterPage() {
//   const router = useRouter();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue,
//     watch
//   } = useForm<RegisterForm>({
//     resolver: zodResolver(registerSchema),
//     defaultValues: {
//       role: "recruiter"
//     }
//   });

//   const selectedRole = watch("role");

//   const onSubmit = async (data: RegisterForm) => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const response = await fetch("http://localhost:8001/api/v1/auth/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name: data.name,
//           email: data.email,
//           password: data.password,
//           role: data.role,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Registration failed");
//       }

//       router.push("/login");
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Registration failed");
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
//               Join the Future of
//               <br />
//               <span style={{ color: '#F59E0B' }}>
//                 Recruitment
//               </span>
//             </h2>

//             <p className="text-xl mb-8 leading-relaxed" style={{ color: '#6B7280' }}>
//               Start your journey with AI-powered recruitment tools that transform 
//               how you hire and get hired.
//             </p>

//             {/* Features */}
//             <div className="space-y-4">
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5" style={{ color: '#F59E0B' }} />
//                 <span style={{ color: '#6B7280' }}>Smart candidate matching</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5" style={{ color: '#F59E0B' }} />
//                 <span style={{ color: '#6B7280' }}>Automated screening process</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Sparkles className="w-5 h-5" style={{ color: '#F59E0B' }} />
//                 <span style={{ color: '#6B7280' }}>Real-time analytics</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Register Form */}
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
//                 Create your account
//               </CardTitle>
//               <CardDescription style={{ color: '#6B7280' }}>
//                 Get started with RecruitAI today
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

//               {/* Register Form */}
//               <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 {/* Name Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="name" className="text-sm font-medium" style={{ color: '#0F172A' }}>
//                     Full Name
//                   </Label>
//                   <div className="relative">
//                     <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
//                           style={{ color: '#6B7280' }} />
//                     <Input
//                       id="name"
//                       type="text"
//                       placeholder="Enter your full name"
//                       className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
//                       style={{ 
//                         backgroundColor: '#F1F5F9',
//                         borderColor: '#6B7280',
//                         color: '#0F172A'
//                       }}
//                       {...register("name")}
//                     />
//                   </div>
//                   {errors.name && (
//                     <p className="text-sm text-red-600">{errors.name.message}</p>
//                   )}
//                 </div>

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
//                       placeholder="Create a password"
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

//                 {/* Confirm Password Field */}
//                 <div className="space-y-2">
//                   <Label htmlFor="confirmPassword" className="text-sm font-medium" style={{ color: '#0F172A' }}>
//                     Confirm Password
//                   </Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
//                           style={{ color: '#6B7280' }} />
//                     <Input
//                       id="confirmPassword"
//                       type="password"
//                       placeholder="Confirm your password"
//                       className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
//                       style={{ 
//                         backgroundColor: '#F1F5F9',
//                         borderColor: '#6B7280',
//                         color: '#0F172A'
//                       }}
//                       {...register("confirmPassword")}
//                     />
//                   </div>
//                   {errors.confirmPassword && (
//                     <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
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
//                       <UserPlus className="w-4 h-4" />
//                       <span>Create Account</span>
//                     </>
//                   )}
//                 </Button>
//               </form>

//               {/* Footer Links */}
//               <div className="text-center">
//                 <p className="text-sm" style={{ color: '#6B7280' }}>
//                   Already have an account?{" "}
//                   <button 
//                     onClick={() => router.push("/login")}
//                     className="font-medium hover:opacity-80 transition-colors"
//                     style={{ color: '#F59E0B' }}
//                   >
//                     Sign in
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
// import { Brain, Building, User, Mail, Lock, ArrowRight } from "lucide-react";
// import { useAuthContext } from "@/contexts/AuthContext";

// const registerSchema = z.object({
//   email: z.string().email("Please enter a valid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
//   role: z.enum(["recruiter", "candidate"]),
// });

// type RegisterForm = z.infer<typeof registerSchema>;

// export default function RegisterPage() {
//   const router = useRouter();
//   const { register: registerUser, isAuthenticated, loading: authLoading, user } = useAuthContext();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue,
//     watch
//   } = useForm<RegisterForm>({
//     resolver: zodResolver(registerSchema),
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

//   const onSubmit = async (data: RegisterForm) => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const result = await registerUser(data.email, data.password, data.role);
      
//       if (result.success) {
//         // Store user role for routing
//         localStorage.setItem("user_role", data.role);
        
//         // Redirect based on role
//         if (data.role === "recruiter") {
//           router.push("/recruiter/dashboard");
//         } else {
//           router.push("/candidate/dashboard");
//         }
//       } else {
//         setError(result.error || 'Registration failed');
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Registration failed");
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
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-20">
//         <div 
//           className="absolute inset-0" 
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
//           }}
//         ></div>
//       </div>
      
//       <div className="relative flex min-h-screen items-center justify-center px-6 py-12">
//         <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
//           <CardHeader className="space-y-4 text-center">
//             <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto">
//               <Brain className="w-6 h-6 text-white" />
//             </div>
//             <CardTitle className="text-2xl font-bold text-slate-900">
//               Create your account
//             </CardTitle>
//             <CardDescription className="text-slate-600">
//               Join RecruitAI today
//             </CardDescription>
//           </CardHeader>

//           <CardContent className="space-y-6">
//             {/* Role Selection */}
//             <Tabs 
//               value={selectedRole} 
//               onValueChange={(value) => setValue("role", value as "recruiter" | "candidate")}
//               className="w-full"
//             >
//               <TabsList className="grid w-full grid-cols-2 h-11">
//                 <TabsTrigger value="candidate" className="flex items-center space-x-2">
//                   <User className="w-4 h-4" />
//                   <span>Candidate</span>
//                 </TabsTrigger>
//                 <TabsTrigger value="recruiter" className="flex items-center space-x-2">
//                   <Building className="w-4 h-4" />
//                   <span>Recruiter</span>
//                 </TabsTrigger>
//               </TabsList>
//             </Tabs>

//             {/* Registration Form */}
//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//               {/* Email Field */}
//               <div className="space-y-2">
//                 <Label htmlFor="email" className="text-sm font-medium text-slate-700">
//                   Email address
//                 </Label>
//                 <div className="relative">
//                   <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                     {...register("email")}
//                   />
//                 </div>
//                 {errors.email && (
//                   <p className="text-sm text-red-600">{errors.email.message}</p>
//                 )}
//               </div>

//               {/* Password Field */}
//               <div className="space-y-2">
//                 <Label htmlFor="password" className="text-sm font-medium text-slate-700">
//                   Password
//                 </Label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
//                   <Input
//                     id="password"
//                     type="password"
//                     placeholder="Create a password (min 6 characters)"
//                     className="pl-10 h-11 border-slate-200 focus:border-purple-500 focus:ring-purple-500"
//                     {...register("password")}
//                   />
//                 </div>
//                 {errors.password && (
//                   <p className="text-sm text-red-600">{errors.password.message}</p>
//                 )}
//               </div>

//               {/* Error Alert */}
//               {error && (
//                 <Alert className="border-red-200 bg-red-50">
//                   <AlertDescription className="text-red-700">
//                     {error}
//                   </AlertDescription>
//                 </Alert>
//               )}

//               {/* Submit Button */}
//               <Button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white flex items-center justify-center space-x-2"
//               >
//                 {isLoading ? (
//                   <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                 ) : (
//                   <>
//                     <span>Create account</span>
//                     <ArrowRight className="w-4 h-4" />
//                   </>
//                 )}
//               </Button>
//             </form>

//             {/* Footer Links */}
//             <div className="text-center">
//               <p className="text-sm text-slate-600">
//                 Already have an account?{" "}
//                 <button 
//                   onClick={() => router.push("/login")}
//                   className="text-purple-600 hover:text-purple-700 font-medium"
//                 >
//                   Sign in
//                 </button>
//               </p>
//             </div>
//           </CardContent>
//         </Card>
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
import { Brain, Building, User, Mail, Lock, ArrowRight, CheckCircle, Shield, Zap } from "lucide-react";

const registerSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["recruiter", "candidate"]),
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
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

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8001'}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          role: data.role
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
        throw new Error(errorData.detail || 'Registration failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
      
      <div className="relative flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">
          {/* Logo and brand */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Brain className="w-9 h-9 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              RecruitAI
            </h1>
            <p className="text-gray-600">Join thousands of companies and candidates</p>
          </div>

          <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-xl shadow-indigo-100/50">
            <CardHeader className="space-y-4 text-center pb-8">
              <CardTitle className="text-3xl font-bold text-gray-900">
                Create your account
              </CardTitle>
              <CardDescription className="text-gray-600 text-lg">
                Start your journey with AI-powered recruitment
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Benefits Section */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 space-y-3">
                <h3 className="font-semibold text-gray-900 mb-3">What you'll get:</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-gray-700">AI-powered candidate matching</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-gray-700">Built-in bias detection</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="w-5 h-5 text-purple-600" />
                    <span className="text-sm text-gray-700">50% faster hiring process</span>
                  </div>
                </div>
              </div>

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
                <p className="text-xs text-gray-500">
                  {selectedRole === 'candidate' 
                    ? 'Find your dream job with AI-powered matching' 
                    : 'Hire top talent faster with intelligent screening'
                  }
                </p>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Work email address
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
                      placeholder="Create a strong password (min 6 characters)"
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

                {/* Terms and Privacy */}
                <div className="text-xs text-gray-500 leading-relaxed">
                  By creating an account, you agree to our{" "}
                  <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a>{" "}
                  and{" "}
                  <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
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
                      <span>Create account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>

              {/* Footer Links */}
              <div className="text-center space-y-4 pt-2">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">or</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Already have an account?{" "}
                  <button 
                    onClick={() => router.push("/login")}
                    className="text-indigo-600 hover:text-indigo-700 font-semibold hover:underline"
                  >
                    Sign in instead
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Trust indicators */}
          <div className="text-center mt-8 space-y-2">
            <p className="text-xs text-gray-500">Trusted by 10,000+ companies worldwide</p>
            <div className="flex items-center justify-center space-x-4 text-gray-400">
              <Shield className="w-4 h-4" />
              <span className="text-xs">Enterprise-grade security</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
