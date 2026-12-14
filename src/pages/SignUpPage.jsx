import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuth, useToast } from '../hooks';

export function SignUpPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Name should be at least 2 characters.';
    }

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please create a password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match yet.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const created = await signup({
        fullName: fullName.trim(),
        email: email.trim(),
      });
      showToast({
        variant: 'success',
        title: `Welcome to MelodyMe, ${created.fullName.split(' ')[0]}!`,
        message: 'Your demo account is ready. Start creating your first song.',
      });
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleGooglePlaceholder = () => {
    showToast({
      variant: 'info',
      title: 'Google Sign Up (Visual Placeholder)',
      message: 'Google OAuth will be connected in the backend integration phase.',
    });
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start turning heartfelt stories into unforgettable songs."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="signup-name"
          label="Full Name"
          type="text"
          placeholder="e.g. Aarav Mehta"
          icon={User}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          required
        />

        <Input
          id="signup-email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />

        <Input
          id="signup-password"
          label="Password"
          type="password"
          placeholder="Minimum 6 characters"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          required
        />

        <Input
          id="signup-confirm-password"
          label="Confirm Password"
          type="password"
          placeholder="Re-enter your password"
          icon={Lock}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          required
        />

        <Button type="submit" className="w-full" loading={loading}>
          Create Account
        </Button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-slate-400">Or</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGooglePlaceholder}
        >
          <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.02 21.14 7.19 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.02 14.01c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.25H1.01C.37 7.53 0 8.97 0 10.5s.37 2.97 1.01 4.25l4.01-3.14v2.4Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.02 2.86 1.01 7.05l4.01 3.14C6 6.94 8.75 4.75 12 4.75Z"
            />
          </svg>
          Sign up with Google (Demo)
        </Button>
      </form>

      <p className="text-center text-xs text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-violet-700 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

