import React, { useState } from 'react';
import { Mail, MessageSquare, MapPin, Check, AlertCircle } from 'lucide-react';
import Card from './Card';
import Button from './Button';

/**
 * Reusable contact sales / support form block
 */
const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please fill in all details and enter a valid email.');
      return;
    }
    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 border-t border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-955/20 transition-colors text-left scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Get in touch</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">We’d love to hear from you.</h2>
          <p className="text-xs text-neutral-450">Have questions about integrations or security? Message our product team.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Details (5 columns) */}
          <div className="md:col-span-5 space-y-6 flex flex-col justify-center">
            
            <div className="flex gap-4">
              <span className="h-9 w-9 rounded-lg bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0 border border-brand-100/50 dark:border-brand-900/60">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <div className="space-y-0.5 text-left">
                <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Email Support</span>
                <span className="block text-xs text-neutral-450">support@connecthub.com</span>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="h-9 w-9 rounded-lg bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0 border border-brand-100/50 dark:border-brand-900/60">
                <MessageSquare className="h-4.5 w-4.5" />
              </span>
              <div className="space-y-0.5 text-left">
                <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Community Hub</span>
                <span className="block text-xs text-neutral-450">join.slack.connecthub.com</span>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="h-9 w-9 rounded-lg bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0 border border-brand-100/50 dark:border-brand-900/60">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <div className="space-y-0.5 text-left">
                <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Headquarters</span>
                <span className="block text-xs text-neutral-450">New York City, NY, US</span>
              </div>
            </div>

          </div>

          {/* Message Form (7 columns) */}
          <div className="md:col-span-7">
            <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-6 shadow-sm">
              {success ? (
                <div className="bg-success-500/10 border border-success-500/20 text-success-500 p-4 rounded-md flex items-start gap-2.5 text-xs">
                  <Check className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Message Dispatched!</span>
                    <p className="mt-1 text-neutral-455 leading-relaxed">
                      Thank you. We have received your inquiry. A team member will follow up within 24 business hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Your Name</label>
                      <input
                        type="text"
                        placeholder="Alex Mercer"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
                        disabled={loading}
                        required
                      />
                    </div>
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Email Address</label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
                        disabled={loading}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-neutral-455 uppercase tracking-wider block">Message Details</label>
                    <textarea
                      rows="4"
                      placeholder="Write details about your workspace needs..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="input-default text-xs py-2 px-3 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60 resize-none"
                      disabled={loading}
                      required
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-1.5 text-[10px] text-error-500 mt-1 select-none leading-none">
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
                    {loading ? 'Dispatching Message...' : 'Send Inquiry'}
                  </Button>
                </form>
              )}
            </Card>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
