import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Video, Calendar, ShieldCheck, Mail } from 'lucide-react';
import LandingNavbar from '../components/LandingNavbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Benefits from '../components/Benefits';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';
import Newsletter from '../components/Newsletter';
import CTA from '../components/CTA';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Footer from '../components/Footer';

// Reusable FAQ Accordion Item component using Framer Motion
const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <Card 
      variant="flat" 
      onClick={onToggle}
      className="p-4 hover:border-neutral-300 dark:hover:border-neutral-800 transition-colors cursor-pointer select-none border border-neutral-200/60 dark:border-neutral-900"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white leading-tight">
          {question}
        </h3>
        <motion
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-neutral-400 p-0.5 rounded shrink-0"
        >
          <ChevronDown className="h-4 w-4" />
        </motion>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 10 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-xs text-neutral-455 leading-relaxed">
              {answer}
            </p>
          </motion>
        )}
      </AnimatePresence>
    </Card>
  );
};

/**
 * ConnectHub Production-Quality Landing Page
 */
const Landing = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  // FAQ items list
  const faqs = [
    {
      question: 'Do external guests need an account to join meetings?',
      answer: 'No, external guests can click your secure huddle link and join instantly in their browser. They do not need to download an application or sign up for a ConnectHub account.',
    },
    {
      question: 'Is ConnectHub secure for business calls?',
      answer: 'Yes. ConnectHub uses WebRTC protocols where audio, video, and screen-shares are sent directly between team members (peer-to-peer) and encrypted with AES-128 SRTP. Your data does not flow through or get recorded on central servers.',
    },
    {
      question: 'Which third-party services can I integrate?',
      answer: 'ConnectHub currently integrates with Slack (notification announcements), GitHub (linking push triggers to chat logs), and Linear (connecting meeting huddles directly to workspace tasks).',
    },
  ];

  // Testimonials list
  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'Head of Product, Segment',
      quote: 'ConnectHub replaced three distinct SaaS subscriptions for us. Our developers can run quick audio huddles, screen-share mock drafts, and resolve issues synchronously without bouncing between tools.',
      initials: 'SJ',
    },
    {
      name: 'Alex Mercer',
      role: 'Frontend Engineer, Vercel',
      quote: 'The design is incredibly clean and minimal, which keeps our team focused. The screen sharing resolution is outstandingly high, and linking calls directly back to Linear has saved us hours of logging overhead.',
      initials: 'AM',
    },
    {
      name: 'Mike Rossi',
      role: 'UX Design Director, Acme Corp',
      quote: "Being able to whiteboard directly on top of screen-shares in real-time during design reviews has been a game-changer for our team. It makes remote client feedback sessions feel like we're in the same room.",
      initials: 'MR',
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-955 text-neutral-550 dark:text-neutral-450 font-sans transition-colors duration-200 overflow-x-hidden flex flex-col justify-between">
      <div>
        {/* 1. Navbar */}
        <LandingNavbar />

        {/* 2. Hero Section */}
        <main>
          <Hero />

          {/* 3. Trusted by Section */}
          <section className="border-y border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-955/30 py-10 px-6 transition-colors select-none">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest text-center leading-none">
                Trusted by teams at the world's most innovative organizations
              </span>
              <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-8 max-w-4xl mx-auto opacity-45 dark:opacity-30 text-xs font-bold tracking-wider text-center">
                <div>FIGMA</div>
                <div>▲ VERCEL</div>
                <div>SLACK</div>
                <div>GITHUB</div>
                <div>LINEAR</div>
              </div>
            </div>
          </section>

          {/* 4. Features Grid */}
          <Features />

          {/* 4.5 Benefits Grid */}
          <Benefits />

          {/* 5. How it Works Section */}
          <section id="how-it-works" className="py-24 border-t border-neutral-200/80 dark:border-neutral-900/60 bg-white dark:bg-neutral-955/20 transition-colors">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center max-w-3xl mx-auto space-y-3 mb-20">
                <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Workflow</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">Launch huddles in three simple steps.</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                {/* Step 1 */}
                <div className="space-y-4">
                  <div className="h-8 w-8 rounded-full bg-brand-500 text-white font-bold text-sm flex items-center justify-center shadow-sm">1</div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-tight">Configure workspace</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Generate your customized ConnectHub room namespace (e.g. <code>connecthub.com/your-team</code>) in one click. No sign-ups or downloads required for guests.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="space-y-4">
                  <div className="h-8 w-8 rounded-full bg-brand-500 text-white font-bold text-sm flex items-center justify-center shadow-sm">2</div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-tight">Invite teammates</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Share the secure URL link via email, Slack, or calendar events. Integrations automatically notify team members when a call launches.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="space-y-4">
                  <div className="h-8 w-8 rounded-full bg-brand-500 text-white font-bold text-sm flex items-center justify-center shadow-sm">3</div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-tight">Collaborate live</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Discuss screenshares, wireframe canvas elements live, and chat in threads. Log issues directly back into GitHub or Linear without leaving the call.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5.5 Pricing Tiers */}
          <Pricing />

          {/* 6. Testimonials Section */}
          <section className="py-24 border-t border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-955/20 transition-colors">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
                <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Reviews</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">Loved by high-performing product teams.</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                {reviews.map((r, index) => (
                  <Card key={index} variant="default" className="p-6 flex flex-col justify-between gap-6">
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">
                      "{r.quote}"
                    </p>
                    <div className="flex items-center gap-2.5">
                      <Avatar name={r.name} size="md" className="shrink-0" />
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-neutral-900 dark:text-white leading-tight truncate">{r.name}</span>
                        <span className="block text-[10px] text-neutral-400 truncate mt-0.5">{r.role}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* 7. FAQ Section */}
          <section id="faq" className="py-24 max-w-3xl mx-auto px-6 scroll-mt-12 text-left">
            <div className="text-center space-y-3 mb-16">
              <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Help</span>
              <h2 className="text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFaqIdx === index}
                  onToggle={() => setOpenFaqIdx(openFaqIdx === index ? null : index)}
                />
              ))}
            </div>
          </section>

          {/* 7.5 Contact, Newsletter, CTA */}
          <Contact />
          <Newsletter />
          <CTA />

        </main>
      </div>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
};

export default Landing;
