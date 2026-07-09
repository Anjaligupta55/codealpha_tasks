import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

/**
 * Account Registration page component for ConnectHub
 */
const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  // Load dark mode theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [agreeError, setAgreeError] = useState('');
  const [generalError, setGeneralError] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNameError('');
    setEmailError('');
    setPasswordError('');
    setAgreeError('');
    setGeneralError('');

    let hasError = false;

    // Name validation
    if (!name.trim()) {
      setNameError('Full name is required');
      hasError = true;
    }

    // Email validation
    if (!email.trim()) {
      setEmailError('Email address is required');
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Please enter a valid email address');
      hasError = true;
    }

    // Password validation
    if (!password.trim()) {
      setPasswordError('Password is required');
      hasError = true;
    } else if (password.trim().length < 6) {
      setPasswordError('Password must be at least 6 characters');
      hasError = true;
    }

    // Checkbox agreement validation
    if (!agree) {
      setAgreeError('You must accept the terms to proceed');
      hasError = true;
    }

    if (!hasError) {
      const res = await register(name.trim(), email.trim(), password);
      if (res.success) {
        // Navigate to VerifyEmail page, passing the verification token
        navigate(`/verify-email?token=${res.verificationToken}&email=${encodeURIComponent(email.trim())}`);
      } else {
        setGeneralError(res.error);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-neutral-50 dark:bg-neutral-955 transition-colors duration-200 select-none">
      <div className="w-full max-w-[380px] space-y-6">
        
        {/* Brand Logo Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <Link to="/" className="h-10 w-10 rounded-xl bg-brand-500 flex items-center justify-center text-white font-bold text-xl shadow-md focus-ring">
            C
          </Link>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white mt-2">Create your account</h1>
          <p className="text-xs text-neutral-455">Get started with a free collaborative workspace today.</p>
        </div>

        {/* Register Card wrapper */}
        <Card variant="default" className="shadow-md">
          <Card.Body className="space-y-6 p-6">
            
            {/* OAuth Buttons */}
            <div className="space-y-2">
              <Button variant="secondary" className="w-full text-xs font-semibold flex items-center justify-center gap-2">
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.478 0-6.3-2.823-6.3-6.3 0-3.478 2.822-6.3 6.3-6.3 1.63 0 3.11.619 4.234 1.729l3.07-3.07C19.26 2.68 15.975 1.5 12.24 1.5 6.363 1.5 1.5 6.363 1.5 12.24s4.863 10.74 10.74 10.74c5.795 0 10.74-4.113 10.74-10.74 0-.675-.06-1.32-.175-1.955H12.24z"/>
                </svg>
                <span>Sign up with Google</span>
              </Button>

              <Button variant="secondary" className="w-full text-xs font-semibold flex items-center justify-center gap-2">
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
                <span>Sign up with GitHub</span>
              </Button>
            </div>

            {/* Split Divider */}
            <div className="flex items-center gap-3 my-2">
              <hr className="flex-1 border-t border-neutral-100 dark:border-neutral-800" />
              <span className="text-[10px] text-neutral-455 font-bold uppercase tracking-wider">or sign up with email</span>
              <hr className="flex-1 border-t border-neutral-100 dark:border-neutral-800" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              
              {/* Name */}
              <Input
                id="name"
                label="Full Name"
                placeholder="e.g. Alex Mercer"
                value={name}
                error={nameError}
                onChange={(e) => setName(e.target.value)}
                required
              />

              {/* Email */}
              <Input
                id="email"
                type="email"
                label="Email Address"
                placeholder="you@connecthub.com"
                value={email}
                error={emailError}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              {/* Password */}
              <div className="space-y-1.5 w-full text-left">
                <label htmlFor="password" className="label-default mb-0">Password</label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className={`input-default pr-10 ${passwordError ? 'input-error' : ''}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-455 hover:text-neutral-700 dark:hover:text-neutral-200"
                  >
                    {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
                {passwordError && (
                  <p className="text-xs text-error-500 font-semibold">{passwordError}</p>
                )}
              </div>

              {/* Consent checkbox */}
              <div className="space-y-1.5 w-full text-left">
                <label className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-405 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="checkbox-default mt-0.5 shrink-0"
                  />
                  <span>
                    I agree to the{' '}
                    <a href="#" className="font-semibold text-brand-500 hover:text-brand-600 dark:text-brand-400 hover:underline">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="font-semibold text-brand-500 hover:text-brand-600 dark:text-brand-400 hover:underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>
                {agreeError && (
                  <p className="text-xs text-error-500 font-semibold mt-1">{agreeError}</p>
                )}
              </div>

              {generalError && (
                <p className="text-xs text-error-500 font-semibold text-center mt-1">{generalError}</p>
              )}

              {/* Submit */}
              <Button type="submit" variant="primary" className="w-full text-xs font-semibold mt-2">
                Create Account
              </Button>

            </form>

          </Card.Body>
        </Card>

        {/* Redirect Footer link */}
        <p className="text-center text-xs text-neutral-455">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-brand-500 hover:text-brand-600 dark:text-brand-400 hover:underline focus-ring rounded px-0.5">
            Sign in instead
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;
