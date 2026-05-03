import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Clock, ShieldCheck, Database, History, FileImage, Percent, Zap } from 'lucide-react';

const features = [
  { icon: Scan, title: 'AI Deepfake Detection', desc: 'State-of-the-art CNNs to spot inconsistencies.' },
  { icon: Clock, title: 'Real-time Analysis', desc: 'Get results instantly without waiting.' },
  { icon: ShieldCheck, title: 'Face Manipulation Detection', desc: 'Pinpoint specific face-swapping techniques.' },
  { icon: Database, title: 'Secure Cloud Storage', desc: 'Your data is encrypted and stored safely.' },
  { icon: History, title: 'Detection History', desc: 'Access your previous scan results anytime.' },
  { icon: FileImage, title: 'Multi-format Support', desc: 'Works with JPG, PNG, WEBP, and more.' },
  { icon: Percent, title: 'AI Confidence Score', desc: 'Clear probability metrics for every scan.' },
  { icon: Zap, title: 'Fast API Response', desc: 'Integrate our engine into your own apps via API.' }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative bg-[#0b0c10]/50 border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-[#0b0c10] to-[#0b0c10] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-pink-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Features</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            Unparalleled <span className="text-gradient">Detection Capabilities</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Everything you need to ensure digital authenticity in one powerful platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl hover:bg-white/10 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
