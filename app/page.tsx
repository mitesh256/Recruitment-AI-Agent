// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
//       <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={180}
//           height={38}
//           priority
//         />
//         <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
//           <li className="mb-2 tracking-[-.01em]">
//             Get started by editing{" "}
//             <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
//               app/page.tsx
//             </code>
//             .
//           </li>
//           <li className="tracking-[-.01em]">
//             Save and see your changes instantly.
//           </li>
//         </ol>

//         <div className="flex gap-4 items-center flex-col sm:flex-row">
//           <a
//             className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={20}
//               height={20}
//             />
//             Deploy now
//           </a>
//           <a
//             className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Read our docs
//           </a>
//         </div>
//       </main>
//       <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="/file.svg"
//             alt="File icon"
//             width={16}
//             height={16}
//           />
//           Learn
//         </a>
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="/window.svg"
//             alt="Window icon"
//             width={16}
//             height={16}
//           />
//           Examples
//         </a>
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="/globe.svg"
//             alt="Globe icon"
//             width={16}
//             height={16}
//           />
//           Go to nextjs.org →
//         </a>
//       </footer>
//     </div>
//   );
// }
// app/page.tsx







// app/page.tsx
// app/page.tsx





// export default function HomePage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
//       <div className="container mx-auto px-4 py-16">
//         <div className="max-w-4xl mx-auto text-center">
          
//           {/* AI Icon */}
//           <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-8 shadow-lg animate-bounce-gentle">
//             <span className="text-3xl">🤖</span>
//           </div>

//           {/* Main Heading */}
//           <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fadeIn">
//             AI Recruitment Agent
//           </h1>
          
//           <p className="text-xl md:text-2xl text-gray-600 mb-8 animate-slideUp">
//             Smart, Fair, Collaborative Hiring
//           </p>
          
//           <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
//             Transform your recruitment with ethical AI that eliminates bias while enhancing both recruiter and candidate experience.
//           </p>

//           {/* Main Action Buttons */}
//           <div className="space-y-4 mb-16">
//             <a 
//               href="/register"
//               className="block w-full max-w-md mx-auto py-4 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
//             >
//               🚀 Create Account
//             </a>
            
//             <a 
//               href="/register"
//               className="block w-full max-w-md mx-auto py-4 px-8 border-2 border-blue-500 text-blue-600 hover:bg-blue-50 font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
//             >
//               📝 Sign Up Now
//             </a>
//           </div>

//           {/* Already have account */}
//           <div className="mb-16">
//             <p className="text-gray-600 mb-4">Already have an account?</p>
//             <a 
//               href="/login"
//               className="inline-flex items-center py-3 px-6 text-blue-600 hover:text-blue-800 font-medium transition-colors border-b border-transparent hover:border-blue-600"
//             >
//               🔑 Sign In Here
//             </a>
//           </div>

//           {/* Key Features - Simple Icons */}
//           <div className="grid md:grid-cols-3 gap-8 mb-16">
//             <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
//               <div className="text-4xl mb-4">⚖️</div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">Bias-Free</h3>
//               <p className="text-gray-600">Eliminate unconscious bias in hiring decisions</p>
//             </div>
            
//             <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
//               <div className="text-4xl mb-4">🤝</div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">Human-AI</h3>
//               <p className="text-gray-600">AI assists, humans decide - perfect balance</p>
//             </div>
            
//             <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
//               <div className="text-4xl mb-4">📈</div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">50% Faster</h3>
//               <p className="text-gray-600">Reduce time-to-hire significantly</p>
//             </div>
//           </div>

//           {/* Bottom CTA */}
//           <div className="bg-white rounded-2xl p-8 shadow-xl">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">
//               Ready to Get Started?
//             </h2>
//             <p className="text-gray-600 mb-6">
//               Join thousands of companies using ethical AI for fair hiring
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <a 
//                 href="/register"
//                 className="inline-flex items-center justify-center py-3 px-8 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
//               >
//                 ✨ Create Free Account
//               </a>
              
//               <a 
//                 href="/register"
//                 className="inline-flex items-center justify-center py-3 px-8 border-2 border-green-500 text-green-600 hover:bg-green-50 font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
//               >
//                 🎯 Start Free Trial
//               </a>
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="mt-12 text-center text-gray-500">
//             <p>© 2025 AI Recruitment Agent - Ethical Hiring Technology</p>
//           </div>

//         </div>
//       </div>
//     </div>
//   )
// }


import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Brain, ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800" style={{ backgroundColor: '#0F172A' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F59E0B' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
      </div>
      
      <div className="relative flex min-h-screen items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center" style={{ color: '#F1F5F9' }}>
          {/* Logo */}
          <div className="flex items-center justify-center space-x-3 mb-8">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg" 
                 style={{ backgroundColor: '#F59E0B' }}>
              <Brain className="w-9 h-9 text-white" />
            </div>
            <h1 className="text-4xl font-bold" style={{ color: '#F59E0B' }}>
              RecruitAI
            </h1>
          </div>

          {/* Main Heading */}
          <h2 className="text-6xl font-bold leading-tight mb-6" style={{ color: '#F1F5F9' }}>
            AI-Powered
            <br />
            <span style={{ color: '#F59E0B' }}>
              Recruitment Platform
            </span>
          </h2>

          <p className="text-xl mb-12 leading-relaxed max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            Transform your hiring process with intelligent candidate matching, 
            bias detection, and seamless collaboration between humans and AI.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center space-y-3">
              <Sparkles className="w-8 h-8" style={{ color: '#F59E0B' }} />
              <span style={{ color: '#6B7280' }}>50% faster time-to-hire</span>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Sparkles className="w-8 h-8" style={{ color: '#F59E0B' }} />
              <span style={{ color: '#6B7280' }}>AI-powered bias detection</span>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Sparkles className="w-8 h-8" style={{ color: '#F59E0B' }} />
              <span style={{ color: '#6B7280' }}>Intelligent candidate scoring</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button 
                className="text-white px-8 py-3 text-lg h-12 flex items-center justify-center hover:opacity-90 transition-all"
                style={{ backgroundColor: '#F59E0B', border: 'none' }}
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/register">
              <Button 
                variant="outline" 
                className="px-8 py-3 text-lg h-12 border-2 hover:opacity-80 transition-all"
                style={{ 
                  borderColor: '#F59E0B', 
                  color: '#F59E0B',
                  backgroundColor: 'transparent'
                }}
              >
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
