
export interface Listing {
  id: string;
  username: string;
  platform: 'Discord';
  type: 'username' | 'vanity';
  price: number;
  oge: boolean;
  description?: string;
}

export interface AuthTokenPayload {
  sub: string; // Subject (user)
  role: 'admin';
  exp: number; // Expiration Timestamp
  iat: number; // Issued At Timestamp
}

export interface LoginResponse {
  success: boolean;
  token?: string;
  error?: string;
  expiresAt?: number;
}
