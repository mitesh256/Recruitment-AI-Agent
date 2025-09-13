// // src/lib/auth.ts
// interface LoginCredentials {
//   email: string;
//   password: string;
// }

// interface RegisterData {
//   email: string;
//   password: string;
//   role: 'recruiter' | 'candidate';
// }

// interface AuthResponse {
//   access_token: string;
//   token_type: string;
// }

// interface UserProfile {
//   user: {
//     id: string;
//     email: string;
//     role: string;
//     created_at: string;
//   };
//   message: string;
// }

// // ✅ Get API URL from environment variables
// const getAuthApiUrl = () => {
//   const url = process.env.NEXT_PUBLIC_AUTH_API_URL;
//   if (!url) {
//     console.error('NEXT_PUBLIC_AUTH_API_URL is not defined');
//     return 'http://localhost:8001'; // fallback
//   }
//   return url;
// };

// export const authService = {
//   async login(credentials: LoginCredentials): Promise<AuthResponse> {
//     const response = await fetch(`${getAuthApiUrl()}/login`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(credentials),
//     });

//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.detail || 'Login failed');
//     }

//     const data = await response.json();
//     return data;
//   },

//   async register(data: RegisterData): Promise<AuthResponse> {
//     const response = await fetch(`${getAuthApiUrl()}/register`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(data),
//     });

//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.detail || 'Registration failed');
//     }

//     // After successful registration, automatically log in
//     return this.login({ email: data.email, password: data.password });
//   },

//   async getCurrentUser(): Promise<UserProfile | null> {
//     const token = this.getToken();
//     if (!token) return null;

//     try {
//       const response = await fetch(`${getAuthApiUrl()}/profile`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (!response.ok) {
//         this.logout();
//         return null;
//       }

//       return response.json();
//     } catch (error) {
//       console.error('Failed to get current user:', error);
//       this.logout();
//       return null;
//     }
//   },

//   logout(): void {
//     if (typeof window !== 'undefined') {
//       localStorage.removeItem('access_token');
//       localStorage.removeItem('user_role');
//       window.location.href = '/login';
//     }
//   },

//   getToken(): string | null {
//     if (typeof window !== 'undefined') {
//       return localStorage.getItem('access_token');
//     }
//     return null;
//   },

//   getUserRole(): string | null {
//     if (typeof window !== 'undefined') {
//       return localStorage.getItem('user_role');
//     }
//     return null;
//   },

//   isAuthenticated(): boolean {
//     return !!this.getToken();
//   }
// };



// src/lib/auth.ts

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  password: string;
  role: 'recruiter' | 'candidate';
}

interface AuthResponse {
  access_token: string;
  token_type: string;
}

interface UserProfile {
  user: {
    id: string;
    email: string;
    role: string;
    created_at: string;
  };
}

// Get API URL from environment variables with fallback
const getAuthApiUrl = () => {
  if (typeof window !== 'undefined') {
    // Client-side
    return process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8001';
  }
  // Server-side fallback
  return 'http://localhost:8001';
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await fetch(`${getAuthApiUrl()}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Login failed');
    }

    const data = await response.json();
    
    // Store token immediately after successful login
    if (typeof window !== 'undefined' && data.access_token) {
      localStorage.setItem('access_token', data.access_token);
    }
    
    return data;
  },

  async register(data: RegisterData): Promise<any> {
    const response = await fetch(`${getAuthApiUrl()}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Registration failed');
    }

    return response.json();
  },

  async getCurrentUser(): Promise<UserProfile | null> {
    const token = this.getToken();
    if (!token) {
      console.log('No token found');
      return null;
    }

    try {
      const response = await fetch(`${getAuthApiUrl()}/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        console.log('Profile request failed:', response.status);
        this.logout();
        return null;
      }

      const data = await response.json();
      console.log('User profile loaded:', data);
      return data;
    } catch (error) {
      console.error('Failed to get current user:', error);
      this.logout();
      return null;
    }
  },

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user_role');
      // Use window.location instead of router to force full page reload
      window.location.href = '/login';
    }
  },

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('access_token');
    }
    return null;
  },

  getUserRole(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('user_role');
    }
    return null;
  },

  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token;
  }
};
