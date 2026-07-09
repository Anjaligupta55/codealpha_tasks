import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

/**
 * ConnectHub OTP 6-Digit Code Authentication Verification Page
 */
const OtpVerification = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(45);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    
    const newCode = [...code];
    newCode[index] = value.substring(value.length - 1);
    setCode(newCode);

    // Auto-focus next field input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
        const newCode = [...code];
        newCode[index - 1] = '';
        setCode(newCode);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpValue = code.join('');
    if (otpValue.length < 6) {
      setError('Please fill in all 6-digit code digits.');
      return;
    }
    
    setError('');
    setLoading(true);

    // Simulate OTP verification API
    setTimeout(() => {
      setLoading(false);
      if (otpValue === '123456') {
        navigate('/app');
      } else {
        setError('Incorrect verification code. Hint: Use code 123456');
      }
    }, 1500);
  };

  const handleResend = () => {
    if (timer > 0) return;
    setTimer(45);
    alert('A new 6-digit security code has been dispatched.');
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-955 flex items-center justify-center p-6 select-none transition-colors duration-200">
      
      <Card variant="default" className="w-full max-w-md p-8 border border-neutral-200 dark:border-neutral-900 shadow-lg text-left">
        
        {/* Logo Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex h-9 w-9 bg-brand-500 rounded items-center justify-center text-white font-bold text-lg select-none">
            C
          </div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight">Two-Factor Authentication</h1>
          <p className="text-xs text-neutral-450">
            A 6-digit one-time passcode has been sent to your phone.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* OTP Code Grids */}
          <div className="flex gap-2 justify-center py-2 select-none">
            {code.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-input-${idx}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                disabled={loading}
                className="w-10 h-12 text-center text-lg font-bold border border-neutral-200 dark:border-neutral-850 rounded bg-neutral-50 dark:bg-neutral-950 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none"
              />
            ))}
          </div>

          {/* Form Validation Indicator */}
          {error && (
            <div className="flex items-center gap-1.5 justify-center text-[10px] text-error-500 select-none leading-none">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Verification Actions */}
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="w-full text-xs font-semibold py-2 justify-center"
          >
            {loading ? 'Verifying Code...' : 'Submit Verification Key'}
          </Button>

          {/* Countdown code retry */}
          <div className="text-center text-xs text-neutral-500 select-none">
            {timer > 0 ? (
              <span>Resend security code in <strong className="font-mono">{timer}s</strong></span>
            ) : (
              <button 
                type="button" 
                onClick={handleResend}
                className="text-brand-500 hover:text-brand-600 font-semibold"
              >
                Resend security code
              </button>
            )}
          </div>

          <div className="text-center pt-2 select-none border-t border-neutral-100 dark:border-neutral-900 mt-2">
            <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-neutral-450 hover:text-neutral-900 dark:hover:text-white font-semibold transition-colors">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Cancel & Sign In</span>
            </Link>
          </div>

        </form>

      </Card>

    </div>
  );
};

export default OtpVerification;
