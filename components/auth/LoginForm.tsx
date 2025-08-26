'use client'
import { useState} from 'react'

interface LoginFormProps {
    onSubmit: (email: string, password: string) => void
}

export function LoginForm({ onSubmit}: LoginFormProps) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            await onSubmit(email, password)
        } finally {
            setIsLoading(false)
        }
    }
    return (
        <form className='mt-8 space-y-6' onSubmit={handleSubmit}>
            <div className='space-y-4'>
                <div>
                    <label htmlFor='email' className='block text-sm font-medium text-gray-700'>
                        Email address
                    </label>
                    <input 
                        id='email'
                        name='email'
                        type='email'
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                    placeholder='Enter your Email'
                    />
                </div>
                <div>
                    <label htmlFor='password' className='block text-sm font-medium text-gray-700'>
                        Password
                    </label>
                    <input
                        id='password'
                        name='password'
                        type='password'
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                        placeholder='Enter your Password'

                    />
                </div>
            </div>
            <div>
                <button
                    type='submit'
                    disabled={isLoading}
                    className='group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                    {isLoading ? 'Loading...' : 'Sign in'}
                </button>
            </div>
        </form>
    )
}