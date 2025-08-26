// components/ui/Checkbox.tsx
'use client'
import { Check } from 'lucide-react'

interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
  className?: string
}

export function Checkbox({ 
  checked, 
  onChange, 
  label, 
  description,
  className = "" 
}: CheckboxProps) {
  return (
    <div className={`flex items-start space-x-3 ${className}`}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
          id={`checkbox-${label.replace(/\s+/g, '-').toLowerCase()}`}
        />
        <label
          htmlFor={`checkbox-${label.replace(/\s+/g, '-').toLowerCase()}`}
          className={`
            relative flex items-center justify-center w-5 h-5 border-2 rounded cursor-pointer
            transition-all duration-200 ease-in-out
            ${checked 
              ? 'bg-blue-600 border-blue-600 text-white' 
              : 'bg-white border-gray-300 hover:border-blue-400'
            }
          `}
        >
          {checked && (
            <Check 
              size={12} 
              className="animate-scaleIn"
              style={{
                animation: 'scaleIn 0.15s ease-out'
              }}
            />
          )}
        </label>
      </div>
      
      <div className="flex-1">
        <label
          htmlFor={`checkbox-${label.replace(/\s+/g, '-').toLowerCase()}`}
          className="text-sm font-medium text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
        >
          {label}
        </label>
        {description && (
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        )}
      </div>
    </div>
  )
}
