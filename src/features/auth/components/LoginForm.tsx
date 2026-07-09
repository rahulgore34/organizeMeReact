import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import OtpForm from './OtpForm';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const { sendOtp, isLoading } = useAuth();
  const [error,setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const response = await sendOtp(email);

    if (response.success) {
      console.log('OTP Sent', response.success);
      setShowOtp(true);
    } else {
      setError(response.message);
      console.log('Failed to send OTP', response.message);
    }
  };

  return (
    <div className="space-y-4">
      {!showOtp ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {isLoading ? 'Sending...' : 'Continue'}
          </button>
        </form>
      ) : (
        <OtpForm email={email} />
      )}
      {error && (
        <div className="text-red-500 text-sm p-0 m-0">{error}</div>
      )}
    </div>
  );
};

export default LoginForm;
