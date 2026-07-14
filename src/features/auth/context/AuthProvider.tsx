import { type ReactNode, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { sendOtp, verifyOtp } from "../services/AuthService";
import type { AuthActionResult, AuthState, VerifyOtpResponse } from "../types/auth.type";
import { useNavigate } from "react-router-dom";
import { storage } from "../../../utils/storage";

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
  const navigate = useNavigate();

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

    } catch (error: any) {

      console.error(error);

      setAuthState(prev => ({
        ...prev,
        isLoading: false,
      }));

      return { success: false, message: error?.response?.data?.message || "Failed to send OTP" };
    }
  };

  const logout = () => {
    storage.clearAuth();
    setAuthState(initialState);
    navigate("/login");
  };

  // implement otp verification and login logic here
  const verifyOtpHandler = async (email: string, otp: string): Promise<AuthActionResult> => {
    // Implementation for OTP verification
    // This is a placeholder implementation. You should replace it with actual API call and logic.
    try {
      setAuthState(prev => ({
        ...prev,
        isLoading: true,
      }));
      const response = await verifyOtp(email, otp);
      storage.saveAuth({
        token: response.token,
        userId: response.user.id,
        email: response.user.email,
      });
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        isAuthenticated: true,
        token: response.token,
        userId: response.user.id,
        email: response.user.email,
      }));
      navigate("/dashboard");
      return { success: true, message: response.message };


    } catch (error) {
      console.error(error);
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        isAuthenticated: false,
        token: null,
        userId: null,
        email: null,
      }));
      return { success: false, message: "Failed to verify OTP" };
    }
  };

  //refreshing the page keeps the user logged in.
  useEffect(() => {

    const auth = storage.getAuth();

    if (!auth) {
      return;
    }

    setAuthState(prev => ({
      ...prev,
      isAuthenticated: true,
      token: auth.token,
      userId: auth.userId,
      email: auth.email,
    }));

  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        sendOtp: sendOtpHandler,
        logout,
        verifyOtp: verifyOtpHandler,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}