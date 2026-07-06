import React from 'react';
import LoginForm from '../components/LoginForm';

const AuthPage: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-semibold text-slate-800">Sign In</h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default AuthPage;
