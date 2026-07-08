import { type ReactNode, useState } from "react";
import { AuthContext } from "./AuthContext";
import { sendOtp } from "../services/AuthService";
import type { AuthActionResult, AuthState } from "../types/auth.type";

const initialState: AuthState = {
  isLoading: false,
  isAuthenticated: false,

  pendingEmail: null,
  otpExpiry: null,

  token: null,
  userId: null,
  email: null,
};

type Props = {
  children: ReactNode;
};

export function AuthProvider({ children }: Props) {

  const [authState, setAuthState] =
    useState<AuthState>(initialState);

const sendOtpHandler = async (
    email: string
  ): Promise<AuthActionResult> => {

    try {

      setAuthState(prev => ({
        ...prev,
        isLoading: true,
      }));

      const response = await sendOtp({
        email,
      });

      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        pendingEmail: response.email,
        otpExpiry: response.otpExpiry,
      }));

      return { success: true, message: response.message };

    } catch (error:any) {

      console.error(error);

      setAuthState(prev => ({
        ...prev,
        isLoading: false,
      }));

      return { success: false, message: error?.response?.data?.message ||"Failed to send OTP" };
    }
  };

  const logout = () => {

    setAuthState(initialState);
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        sendOtp: sendOtpHandler,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}