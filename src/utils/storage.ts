const TOKEN_KEY = "token";
const EMAIL_KEY = "email";

export interface StoredAuth {
  token: string;
  email: string;
}

export const storage = {
  saveAuth(auth: StoredAuth) {
    localStorage.setItem(TOKEN_KEY, auth.token);
    localStorage.setItem(EMAIL_KEY, auth.email);
  },

  getAuth(): StoredAuth | null {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      return null;
    }

    return {
      token,
      email: localStorage.getItem(EMAIL_KEY) ?? "",
    };
  },

  clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EMAIL_KEY);
  },
};