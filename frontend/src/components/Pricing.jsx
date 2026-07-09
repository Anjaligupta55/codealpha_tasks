import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import Card from './Card';
import Button from './Button';

/**
 * Reusable pricing tiers grid component
 */
const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annual'

  const plans = [
    {
      name: 'Starter',
      price: billingCycle === 'monthly' ? '$0' : '$0',
      period: 'forever',
      desc: 'Essential real-time audio and text collaboration tools for remote peers.',
      features: [
        'Up to 4 participants per huddle',
        'Standard definition (480p) feed',
        'Shared drive (100MB cap)',
        'Whiteboard canvas basics',
        'Community Slack channel support',
      ],
      buttonText: 'Start for Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: billingCycle === 'monthly' ? '$12' : '$8',
      period: 'per user / mo',
      desc: 'Seamless collaborative grids and unlimited whiteboard layouts for fast teams.',
      features: [
        'Up to 12 participants per huddle',
        'High definition (1080p) screen sharing',
        'Unified Drive storage (5GB cap)',
        'Full FigJam-style whiteboard canvas',
        'Active speakers wave animations',
        'Premium email & chat support',
      ],
      buttonText: 'Upgrade to Pro',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored setup',
      desc: 'Advanced security, logging audits, and custom network options for agencies.',
      features: [
        'Unlimited participants per huddle',
        'Custom subdomains & branding tools',
        'Unlimited unified drive capacity',
        'SSO/SAML login authentication integration',
        'Dedicated success engineer',
        'Custom network SLAs & WebRTC relays',
      ],
      buttonText: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 border-t border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-955/20 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Pricing plans</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">Flexible pricing for high-performing teams.</h2>
          <p className="text-xs text-neutral-450">Unlock screen shares, whiteboards, and channels integration options.</p>
        </div>

        {/* Toggle billing */}
        <div className="flex justify-center mb-16 select-none">
          <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-900 p-1 rounded-md border border-neutral-200/40 dark:border-neutral-850 shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3.5 py-1 text-xs font-bold rounded transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-sm'
                  : 'text-neutral-450 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-3.5 py-1 text-xs font-bold rounded transition-colors flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-sm'
                  : 'text-neutral-450 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              <span>Annually</span>
              <span className="bg-brand-500/10 text-brand-500 text-[8px] font-bold py-0.5 px-1.5 rounded uppercase leading-none">Save 30%</span>
            </button>
          </div>
        </div>

        {/* Grid pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left items-stretch">
          {plans.map((p, index) => (
            <Card
              key={index}
              variant="default"
              className={`border p-6 flex flex-col justify-between relative ${
                p.popular
                  ? 'border-brand-500 bg-brand-500/5 dark:bg-brand-500/5 ring-1 ring-brand-500/30'
                  : 'border-neutral-200/60 dark:border-neutral-900 bg-white'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 right-6 bg-brand-500 text-white text-[8px] font-bold py-1 px-3 rounded-full flex items-center gap-1 shadow-sm select-none uppercase tracking-wider leading-none">
                  <Sparkles className="h-2.5 w-2.5" /> Most Popular
                </span>
              )}

              <div className="space-y-4">
                {/* Header */}
                <div className="space-y-1">
                  <span className="text-xs font-bold text-neutral-850 dark:text-neutral-100">{p.name}</span>
                  <div className="flex items-baseline gap-1 select-none">
                    <span className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white font-mono">{p.price}</span>
                    {p.period && <span className="text-[10px] text-neutral-450 font-mono">{p.period}</span>}
                  </div>
                  <p className="text-[11px] text-neutral-450 leading-relaxed pt-1.5">{p.desc}</p>
                </div>

                <div className="w-full h-px bg-neutral-100 dark:bg-neutral-900 select-none" />

                {/* Features checklist */}
                <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed font-medium">
                  {p.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-brand-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-neutral-100 dark:border-neutral-900 w-full shrink-0">
                <Link
                  to="/register"
                  className={`btn w-full text-xs font-semibold py-2 justify-center ${
                    p.popular
                      ? 'btn-primary'
                      : 'btn-secondary bg-white'
                  }`}
                >
                  {p.buttonText}
                </Link>
              </div>

            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;
