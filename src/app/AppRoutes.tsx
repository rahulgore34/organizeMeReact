import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from '../features/home/Home';
import { Reports } from '../features/reports/Reports';
import { Profile } from '../features/profile/Profile';
import AuthPage from '../features/auth/authpage/AuthPage';
import ProtectedRoute from './ProtectedRoute';
import { MainLayout } from '../layouts/MainLayout';
import { useAuth } from '../features/auth/hooks/useAuth';

export const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard/home" replace /> : <AuthPage />}
      />
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard/home" replace /> : <AuthPage />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="reports" element={<Reports />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};
