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