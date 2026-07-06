import { type ReactNode, useState } from "react";
import { AuthContext } from "./AuthContext";
import { AuthService } from "../services/AuthService";

type Props = {
  children: ReactNode;
};

export function AuthProvider({ children }: Props) {

  const [email, setEmail] = useState<string | null>(
    AuthService.getUserEmail()
  );

  const login = (email: string) => {
    AuthService.login(email);//onl stores in localstorage.
    setEmail(email);
  };

  const logout = () => {
    AuthService.logout();
    setEmail(null);
  };

  return (
    <AuthContext.Provider
      value={{
        email,
        isLoggedIn: !!email,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}