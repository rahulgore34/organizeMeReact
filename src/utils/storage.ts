const TOKEN_KEY = "token";
const USER_ID_KEY = "userId";
const EMAIL_KEY = "email";

export interface StoredAuth {
  token: string;
  userId: string;
  email: string;
}

export const storage = {
  saveAuth(auth: StoredAuth) {
    localStorage.setItem(TOKEN_KEY, auth.token);
    localStorage.setItem(USER_ID_KEY, auth.userId);
    localStorage.setItem(EMAIL_KEY, auth.email);
  },

  getAuth(): StoredAuth | null {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      return null;
    }

    return {
      token,
      userId: localStorage.getItem(USER_ID_KEY) ?? "",
      email: localStorage.getItem(EMAIL_KEY) ?? "",
    };
  },

  clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_ID_KEY);
    localStorage.removeItem(EMAIL_KEY);
  },
};