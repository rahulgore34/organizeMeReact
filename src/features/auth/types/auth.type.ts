export interface SendOtpRequest {
  email: string;
}

export interface SendOtpResponse {
  message: string;
  email: string;
  otpExpiry: string;
}

export interface AuthState {
  isLoading: boolean;
  isAuthenticated: boolean;

  pendingEmail: string | null;
  otpExpiry: string | null;

  token: string | null;
  userId: string | null;
  email: string | null;
}

export interface AuthContextType extends AuthState {
  sendOtp: (email: string) => Promise<AuthActionResult>;
  logout: () => void;
}

export interface AuthActionResult {
  success: boolean;
  message: string;
}