// app/login/page.tsx (Updated - No Theme Toggle)
'use client'
import { useState } from 'react'
import { PasswordInput } from '@/components/ui/PasswordInput'
import { Checkbox } from '@/components/ui/Checkbox'
import { SocialLogins } from '@/components/auth/SocialLogins'
import { ArrowLeft, LogIn, Mail, Lock } from 'lucide-react'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
    selectedRole: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const roles = [
    { id: 'recruiter', name: 'Recruiter', icon: '👔' },
    { id: 'candidate', name: 'Candidate', icon: '🙋' },
    { id: 'admin', name: 'Admin', icon: '⚙️' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.selectedRole) {
      setErrors({ role: 'Please select a role' })
      return
    }

    setIsLoading(true)
    setErrors({})
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      console.log('Login data:', formData)
      alert(`Logging in as ${formData.selectedRole}`)
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-fadeIn">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-lg animate-bounce-gentle">
            <span className="text-2xl">🤖</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">
            Smart, Fair, Collaborative Hiring
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 animate-slideUp">
          {/* Role Selection */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">
              Sign in as:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {roles.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setFormData({...formData, selectedRole: role.id})}
                  className={`
                    p-3 text-center border-2 rounded-lg transition-all duration-200 hover:scale-105
                    ${formData.selectedRole === role.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  <div className="text-2xl mb-1">{role.icon}</div>
                  <div className="text-xs font-medium text-gray-900">{role.name}</div>
                </button>
              ))}
            </div>
            {errors.role && (
              <p className="text-red-500 text-xs mt-2 animate-shake">{errors.role}</p>
            )}
          </div>

          {/* Social Logins */}
          <SocialLogins />

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {errors.general && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3 animate-shake">
                <p className="text-red-600 text-sm">{errors.general}</p>
              </div>
            )}

            <div className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all duration-200"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                  <PasswordInput
                    value={formData.password}
                    onChange={(value) => setFormData({...formData, password: value})}
                    placeholder="Enter your password"
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <Checkbox
                checked={formData.rememberMe}
                onChange={(checked) => setFormData({...formData, rememberMe: checked})}
                label="Remember me"
                className="text-sm"
              />
              
              <a 
                href="#" 
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors hover:underline"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing in...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <LogIn size={18} />
                  <span>Sign In</span>
                </div>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <a 
                href="/register" 
                className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                Sign up here
              </a>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <a 
            href="/" 
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </div>
  )
}
