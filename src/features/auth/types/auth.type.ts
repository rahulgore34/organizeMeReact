export interface SendOtpRequest {
  email: string;
}

// create a new interface for verify otp request
export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  token: string;
  message: string;
  user: {
    id: string;
    email: string;
  };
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
  verifyOtp: (email: string, otp: string) => Promise<AuthActionResult>;
}

export interface AuthActionResult {
  success: boolean;
  message: string;
}