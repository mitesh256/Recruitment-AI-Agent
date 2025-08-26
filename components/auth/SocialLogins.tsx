'use client'
import { useState } from 'react'; // ✅ Only from React

const socialProviders = [
    {
        name: 'Google',
        icon: '🔍',
        color: 'bg-red-500 hover:bg-red-600',
        action: 'google'
    },
    {
        name: 'Github',
        icon: '🐱',
        color: 'bg-gray-800 hover:bg-gray-900',
        action: 'github'
    },
    {
        name: 'LinkedIn',
        icon: '🔗',
        color: 'bg-blue-700 hover:bg-blue-800',
        action: 'linkedin'
    }
]

export function SocialLogins(){

    const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

    const handleSocialLogin = async (provider: string) => {
        setLoadingProvider(provider)

        try {
            await new Promise((resolve) => setTimeout(resolve, 2000))
            console.log(`Logged in with ${provider}`)
            alert(`${provider} Login would happen here`)

        } catch (error) {
            console.error(`Error logging in with ${provider}:`, error)
        } finally {
            setLoadingProvider(null)
        }
    }

    return (
        <div className='space-y-3'>
            <div className='relative'>
                <div className='absolute inset-0 flex items-center'>
                    <div className='w-full border-t border-gray-300' />
                </div>
                <div className='relative flex justify-center text-sm'>
                    <span className='px-2 bg-white text-gray-500'>Or continue with</span>
                </div>
            </div>
            <div className='grid grid-cols-3 gap-3'>
                {socialProviders.map((provider) => (
            <button
                key={provider.name}
                onClick={() => handleSocialLogin(provider.action)}
                disabled={loadingProvider !== null}
                className={`
                    relative flex items-center justify-center px-4 py-2.5 text-white font-medium rounded-md
                    transition-all duration-200 transform hover:scale-105 active:scale-95
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                    ${provider.color}
                `}
            >
                    {loadingProvider === provider.action ?  (
                        <div className='flex item-center space-x-2'>
                            <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'>
                                <span className='sr-only'>Loading...</span>
                            </div>

                        </div>
                    ) : (
                        <div className='flex item-center space-x-2'>
                            <span className='text-lg'>{provider.icon}</span>
                            <span className='text-sm'>{provider.name}</span>
                        </div>
                    )}
                    </button>
                ))}
            </div>
        </div>
    )
}