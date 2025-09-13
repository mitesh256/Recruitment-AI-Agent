export interface Role {
    id: string
    name: string
    description: string
    icon: string
}

const roles: Role[] = [
    { id: 'recruiter', name: 'Recruiter', description: 'Responsible for finding and hiring candidates.', icon: '👔' },
    { id: 'candidate', name: 'Candidate', description: 'Looking for job opportunities.', icon: '👤' },
    { id: 'admin', name: 'Admin', description: 'Manages the recruitment process.', icon: '👮' }
]

interface RoleSelectorProps {
    selectedRole: Role | null
    onRoleSelect: (role: Role) => void
}


export function RoleSelector({ selectedRole, onRoleSelect }: RoleSelectorProps) {
    return (
        <div className="mt-4">
            <p className="text-sm font-medium text-gray-700 mb-3">
                Select your role:
            </p>
            <div className="grid grid-cols-3 gap-2">
                {roles.map((role) => (
                    <button
                        key={role.id}
                        type="button"
                        onClick={() => onRoleSelect(role)}
                        className={`p-3 text-center border rounded-lg transition-colors ${
                            selectedRole?.id === role.id
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-300 hover:border-gray-400'
                        }`}
                    >
                        <div className="text-2xl mb-1">{role.icon}</div>
                        <div className="text-xs font-medium">{role.name}</div>
                        <div className="text-xs text-gray-500">{role.description}</div>
                    </button>
                ))}
            </div>
        </div>
    )
}


