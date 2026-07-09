import React, { useState } from 'react';

type OtpFormProps = {
  email?: string;
};

const OtpForm = ({ email }: OtpFormProps) => {
  const [otp, setOtp] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('OTP submitted:', otp);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="mb-3 text-sm text-slate-600">
        We sent a 6-digit code to{' '}
        <span className="font-medium text-slate-800">{email || 'your email'}</span>.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="otp" className="mb-2 block text-sm font-medium text-slate-700">
            Enter OTP
          </label>
          <input
            type="text"
            id="otp"
            name="otp"
            inputMode="numeric"
            maxLength={6}
            placeholder="123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default OtpForm;
