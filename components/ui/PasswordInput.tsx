'use client'
import { useState } from 'react'; // ✅ Only from React
import { Eye, EyeOff} from 'lucide-react'; // ✅ Only icons from lucide-react

interface PasswordStrength {
    score: number // 0 to 4
    label: string
    color: string
    suggestions: string[]
}

export function PasswordInput({
    value,
    onChange,
    placeholder = "Enter your password",
    showStrength = false,
    className = "",
    ...props
}: {
    value: string
    onChange: (value: string) => void
    placeholder?: string
    showStrength?: boolean
    className?: string
}) {
    const [ showPassword, setShowPassword ] = useState(false)

    const calculatePasswordStrength = (password: string): PasswordStrength => {
        let score = 0
        const suggestions: string[] = []

        if (password.length >= 8) score += 1
        else suggestions.push("Use at least 8 characters.")

        if (/[A-Z]/.test(password)) score += 1
        else suggestions.push("Include uppercase letters.")

        if (/[a-z]/.test(password)) score += 1
        else suggestions.push("Include lowercase letters.")

        if (/\d/.test(password)) score += 1
        else suggestions.push("Include numbers.")

        if (/[^A-Za-z0-9]/.test(password)) score += 1
        else suggestions.push("Include special characters.")

        const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong"]

        const color = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"]

        return {
            score,
            label: labels[score] || "Very Weak",
            color: color[score] || "bg-red-500",
            suggestions
        }
    }
    const strength = calculatePasswordStrength(value)

    return (
        <div className='space-y-2'>
            <div className='relative'>
                <input
                    type={showPassword ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className={`w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${className}`}
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
            </div>

            {showStrength && value && (
                <div className="space-y-2 animate-fadeIn">
                    <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                                className={`h-2 rounded-full transition-all duration-300 ${strength.color}`}
                                style={{ width: `${(strength.score / 5) * 100}%` }}
                            />
                        </div>
                        <span className={`text-sm font-medium ${
                            strength.score <= 2 ? 'text-red-600' :
                            strength.score <= 3 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                            {strength.label}
                        </span>
                    </div>

                    {strength.suggestions.length > 0 && (
                        <div className="text-xs text-gray-600">
                            <p className="font-medium mb-1">To strengthen your password:</p>
                            <ul className="list-disc list-inside space-y-0.5">
                                {strength.suggestions.map((suggestion, index) => (
                                    <li key={index}>{suggestion}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

