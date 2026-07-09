import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

/**
 * ConnectHub Forgot Password Request Page
 */
const ForgotPassword = () => {
  const navigate = useNavigate();
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [devToken, setDevToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);

    const res = await forgotPassword(email.trim());
    setLoading(false);
    if (res.success) {
      setSuccess(true);
      if (res.resetToken) {
        setDevToken(res.resetToken);
      }
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-955 flex items-center justify-center p-6 select-none transition-colors duration-200">
      
      <Card variant="default" className="w-full max-w-md p-8 border border-neutral-200 dark:border-neutral-900 shadow-lg text-left">
        
        {/* Logo Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex h-9 w-9 bg-brand-500 rounded items-center justify-center text-white font-bold text-lg select-none">
            C
          </div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight">Forgot Password?</h1>
          <p className="text-xs text-neutral-450">
            No worries! Enter your email below to receive a password reset link.
          </p>
        </div>

        {success ? (
          <div className="space-y-4">
            <div className="bg-success-500/10 border border-success-500/20 text-success-500 p-4 rounded-md flex items-start gap-2.5 text-xs">
              <Check className="h-4.5 w-4.5 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Reset link sent!</span>
                <p className="mt-1 text-neutral-455 leading-relaxed">
                  We have dispatched password retrieval instructions to <strong>{email}</strong>.
                </p>
              </div>
            </div>
            
            {devToken && (
              <Button
                onClick={() => navigate(`/reset-password?token=${devToken}`)}
                variant="primary"
                className="w-full text-xs font-semibold py-2 justify-center"
              >
                Go to Reset Password (Dev Mode)
              </Button>
            )}

            <Link to="/login" className="btn btn-secondary w-full text-xs font-semibold py-2 justify-center">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Login</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-455 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  placeholder="alex.mercer@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`input-default text-xs py-2 pl-9 ${error ? 'input-error' : ''}`}
                  disabled={loading}
                />
              </div>
              
              {/* Form Validation Indicator */}
              {error && (
                <div className="flex items-center gap-1 text-[10px] text-error-500 mt-1 select-none leading-none">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Buttons */}
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full text-xs font-semibold py-2 justify-center"
            >
              {loading ? 'Sending Request...' : 'Send Reset Link'}
            </Button>

            <div className="text-center pt-2 select-none border-t border-neutral-100 dark:border-neutral-900 mt-2">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-brand-500 hover:text-brand-600 font-semibold transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Login</span>
              </Link>
            </div>

          </form>
        )}

      </Card>

    </div>
  );
};

export default ForgotPassword;
