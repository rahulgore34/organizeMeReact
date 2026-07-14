import { api } from "../../../shared/api/axios";
import { API } from "../../../shared/api/endpoints";
import type { SendOtpRequest, SendOtpResponse, VerifyOtpRequest, VerifyOtpResponse } from "../types/auth.type";

const USER_EMAIL = "userEmail";

export const AuthService = {
  login(email: string) {
    localStorage.setItem(USER_EMAIL, email);
  },

  logout() {
    localStorage.removeItem(USER_EMAIL);
  },

  isLoggedIn() {
    return !!localStorage.getItem(USER_EMAIL);
  },

  getUserEmail() {
    return localStorage.getItem(USER_EMAIL);
  }
};

export const sendOtp = async (payload: SendOtpRequest): Promise<SendOtpResponse> => {
  const response = await api.post<SendOtpResponse>(API.auth.sendOtp, payload);
  return response.data;
};

export const verifyOtp = async (email: string, otp: string): Promise<VerifyOtpResponse> => {
  const response = await api.post<VerifyOtpResponse>(API.auth.verifyOtp, { email, otp });
  return response.data;
};