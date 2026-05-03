import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '$0',
    period: '/month',
    desc: 'Perfect for individuals wanting to verify a few images.',
    features: ['50 Scans per month', 'Web interface access', 'Standard accuracy model', 'Email support'],
    buttonText: 'Start Free',
    isPro: false
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    desc: 'For professionals needing bulk scanning and advanced analytics.',
    features: ['2,000 Scans per month', 'API Access', 'High-accuracy model', 'Detection History', 'Priority support'],
    buttonText: 'Upgrade to Pro',
    isPro: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For large organizations with heavy volume needs.',
    features: ['Unlimited Scans', 'Dedicated API endpoints', 'Custom model tuning', '24/7 Phone support', 'SLA agreement'],
    buttonText: 'Contact Sales',
    isPro: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Simple, <span className="text-gradient">Transparent Pricing</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Choose the perfect plan for your needs. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-3xl p-8 ${
                plan.isPro 
                  ? 'bg-gradient-to-b from-purple-900/40 to-pink-900/10 border border-purple-500/50 shadow-[0_0_40px_rgba(168,85,247,0.2)]' 
                  : 'glass-card'
              }`}
            >
              {plan.isPro && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-bold text-white shadow-lg">
                  MOST POPULAR
                </div>
              )}
              
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">{plan.desc}</p>
              
              <div className="flex items-end gap-1 mb-8">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="text-slate-400 mb-1">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-purple-400" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                plan.isPro 
                  ? 'bg-gradient-glow text-white' 
                  : 'glass border border-white/10 hover:bg-white/10 text-white'
              }`}>
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
