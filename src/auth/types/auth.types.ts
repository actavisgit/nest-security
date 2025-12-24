export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface AuthUserWithRoles extends AuthUser {
  roles: string[];
}

export interface SignUpResponse {
  access_token: string;
  user: AuthUser;
}

export interface SignInResponse {
  access_token: string;
  user: AuthUserWithRoles;
}

export interface LogoutResponse {
  message: string;
}
