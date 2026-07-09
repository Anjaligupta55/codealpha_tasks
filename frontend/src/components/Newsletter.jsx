import React, { useState } from 'react';
import { Mail, Check, AlertCircle } from 'lucide-react';
import Card from './Card';
import Button from './Button';

/**
 * Reusable email newsletter signup box
 */
const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setEmail('');
    }, 1500);
  };

  return (
    <section className="py-20 border-t border-neutral-200/80 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-955/40 transition-colors select-none text-left">
      <div className="max-w-4xl mx-auto px-6">
        <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 bg-white shadow-md">
          
          <div className="space-y-2 md:max-w-md">
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight">Stay updated with ConnectHub</h3>
            <p className="text-xs text-neutral-450 leading-relaxed">
              Sign up for our developer newsletter to get release notes, workflow automation tips, and product previews.
            </p>
          </div>

          <div className="w-full md:max-w-sm">
            {success ? (
              <div className="bg-success-500/10 border border-success-500/20 text-success-500 p-3 rounded-md flex items-center gap-2 text-xs">
                <Check className="h-4.5 w-4.5 shrink-0" />
                <span>Thank you for subscribing to product updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`input-default text-xs py-2 pl-9 ${error ? 'input-error' : ''}`}
                    disabled={loading}
                    required
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-1 text-[10px] text-error-500 select-none leading-none">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{error}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  disabled={loading}
                  className="w-full text-xs font-semibold py-2 justify-center"
                >
                  {loading ? 'Subscribing...' : 'Subscribe to Updates'}
                </Button>
              </form>
            )}
          </div>

        </Card>
      </div>
    </section>
  );
};

export default Newsletter;
