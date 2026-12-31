export interface User { name: string; email: string; role?: string }
export interface Session { token: string; user: User }
export interface Signup { name: string; email: string; phone: string; password: string; rePassword: string }
