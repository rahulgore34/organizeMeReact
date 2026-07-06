export interface AuthContextType {
    isLoggedIn: boolean;
    email: string | null;

    login(email: string): void;

    logout(): void;
}