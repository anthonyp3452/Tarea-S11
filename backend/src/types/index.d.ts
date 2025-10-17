export interface User {
    id: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    success: boolean;
    message?: string;
    token?: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}