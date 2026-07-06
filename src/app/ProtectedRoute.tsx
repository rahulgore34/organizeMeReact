import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth";

type Props = {
  children: React.ReactNode;
};

function ProtectedRoute({ children }: Props) {

  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;