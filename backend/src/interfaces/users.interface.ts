export interface User {
  id?: number;
  username?: string;
  email: string;
  password?: string;
}

export interface AuthenticatedUser {
  id: number;
  username: string;
  email: string;
}
