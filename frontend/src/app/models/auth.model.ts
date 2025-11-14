export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

export interface RegisterResponse {
  token: string;
  user: User;
  message: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  username: string;
  role: string;
  message: string;
}

export interface User {
  id?: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  enabled: boolean;
  accountNonExpired: boolean;
  accountNonLocked: boolean;
  credentialsNonExpired: boolean;
  createdAt?: string;
  updatedAt?: string;
  lastLogin?: string;
}
