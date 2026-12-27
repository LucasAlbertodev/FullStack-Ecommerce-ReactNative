'use client';
import { useState } from 'react';
import Link from 'next/link';
import { handleLogin } from './authActions';
import { useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});

  const [isPosting, setIsPosting] = useState(false);
  const searchParams = useSearchParams();
  const errorMessage = searchParams.get('errorMessage');

  const validateForm = () => {
    const { email, password } = form;
    const newErrors: typeof errors = {};

    if (email.length === 0 && password.length === 0) {
      return;
    }

    if (!email) {
      newErrors.email = 'Email is obligatory';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid format';
    }

    if (!password) {
      newErrors.password = 'Password is obligatory';
    } else if (password.length < 6) {
      newErrors.password = 'Invalid format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { email, password } = form;

    if (!validateForm) return;
    setIsPosting(true);
    setErrors({});

    try {
      await handleLogin(email, password);
    } catch (error) {
      setErrors({ general: 'Invalid credentials' });
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Login</h1>

        <form onSubmit={onLogin} className="space-y-4" onInvalid={validateForm}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-500">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-2 text-gray-800 bg-slate-100 focus:ring-blue-500"
              required
              autoComplete="email"
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-500">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-2 text-gray-800 bg-slate-100 focus:ring-blue-500"
              required
              minLength={6}
              autoComplete="current-password"
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          {errorMessage && (
            <p className="text-sm text-red-500">{errorMessage}</p>
          )}

          <button
            disabled={isPosting}
            type="submit"
            className="mb-4 w-full rounded-md bg-gray-800 py-2 text-white hover:bg-gray-900 disabled:bg-gray-400"
          >
            {isPosting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="flex justify-center text-sm mt-4">
          <span className="text-gray-600">Don’t have an account?</span>
          <Link
            href="/register"
            className="ml-1 font-semibold text-blue-600 hover:underline"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
