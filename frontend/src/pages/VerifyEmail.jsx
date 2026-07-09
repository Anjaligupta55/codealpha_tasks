import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, Check, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

/**
 * ConnectHub Verify Email Pending Page
 */
const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const tokenParam = searchParams.get('token') || '';
  const emailParam = searchParams.get('email') || 'alex.mercer@connecthub.com';

  const { verifyEmail } = useAuth();
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [statusText, setStatusText] = useState('');

  // Auto-verify if token is in search params
  useEffect(() => {
    if (tokenParam) {
      setLoading(true);
      setStatusText('Verifying connection key...');
      verifyEmail(tokenParam).then((res) => {
        setLoading(false);
        if (res.success) {
          setVerified(true);
          setStatusText('Email verified successfully!');
        } else {
          setVerified(false);
          setStatusText('Email verification failed. Token invalid or expired.');
        }
      });
    }
  }, [tokenParam, verifyEmail]);

  const handleSimulateVerify = () => {
    if (!tokenParam) {
      alert('No verification token found in URL query parameters. Please sign up first.');
      return;
    }
    setLoading(true);
    setStatusText('Verifying connection key...');
    verifyEmail(tokenParam).then((res) => {
      setLoading(false);
      if (res.success) {
        setVerified(true);
        setStatusText('Email verified successfully!');
      } else {
        setVerified(false);
        setStatusText('Email verification failed. Token invalid or expired.');
      }
    });
  };

  const handleResendLink = () => {
    setResending(true);
    setTimeout(() => {
      setResending(false);
      alert('Verification email has been resent to your inbox.');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-955 flex items-center justify-center p-6 select-none transition-colors duration-200">
      
      <Card variant="default" className="w-full max-w-md p-8 border border-neutral-200 dark:border-neutral-900 shadow-lg text-left">
        
        {/* Logo Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex h-9 w-9 bg-brand-500 rounded items-center justify-center text-white font-bold text-lg select-none">
            C
          </div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight">Verify Your Email</h1>
          <p className="text-xs text-neutral-455">
            We sent a verification link to <strong>{emailParam}</strong>.
          </p>
        </div>

        {verified ? (
          <div className="space-y-4">
            <div className="bg-success-500/10 border border-success-500/20 text-success-500 p-4 rounded-md flex items-start gap-2.5 text-xs">
              <Check className="h-4.5 w-4.5 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Email Verified!</span>
                <p className="mt-1 text-neutral-455 leading-relaxed">
                  Thank you! Your email is verified. You can now access your team dashboard layout.
                </p>
              </div>
            </div>
            
            <Link to="/app" className="btn btn-primary w-full text-xs font-semibold py-2 justify-center">
              <span>Go to Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex justify-center py-4">
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/15 text-brand-500 shrink-0">
                <Mail className="h-7 w-7" />
                <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-brand-500 border border-white dark:border-neutral-950 animate-ping"></span>
              </span>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center leading-relaxed">
              Please click the link inside the verification email to activate your account namespace. If you didn't receive it, check your spam folder.
            </p>

            {loading ? (
              <div className="flex flex-col items-center justify-center gap-2 select-none">
                <RefreshCw className="h-5 w-5 text-brand-500 animate-spin" />
                <span className="text-[10px] text-neutral-450 font-bold">{statusText}</span>
              </div>
            ) : (
              <div className="space-y-3">
                <Button
                  onClick={handleSimulateVerify}
                  variant="primary"
                  className="w-full text-xs font-semibold py-2 justify-center"
                >
                  Simulate Email Link Click
                </Button>
                
                <Button
                  onClick={handleResendLink}
                  variant="secondary"
                  disabled={resending}
                  className="w-full text-xs font-semibold py-2 justify-center bg-white"
                >
                  {resending ? 'Resending Link...' : 'Resend Verification Email'}
                </Button>
              </div>
            )}

            <div className="text-center pt-2 select-none border-t border-neutral-100 dark:border-neutral-900 mt-2">
              <Link to="/login" className="text-xs text-brand-500 hover:text-brand-600 font-semibold transition-colors">
                Back to Sign In
              </Link>
            </div>
          </div>
        )}

      </Card>

    </div>
  );
};

export default VerifyEmail;
