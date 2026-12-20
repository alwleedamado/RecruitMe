export interface LoginResponse {
    id: string;
    accessToken: string;
    expiresAt: string;
    fullName: string;
    email: string;
    roles: string[];
}
