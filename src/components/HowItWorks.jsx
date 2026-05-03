import React from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Cpu, Search, FileText } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Upload Image',
    description: 'Drag and drop or select an image from your device to get started securely.',
    icon: UploadCloud,
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: '02',
    title: 'AI Analyzes Image',
    description: 'Our proprietary neural networks scan the image for manipulations at the pixel level.',
    icon: Cpu,
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: '03',
    title: 'Detect Manipulation',
    description: 'Identifies deepfakes, AI generation, face-swaps, and subtle retouching.',
    icon: Search,
    color: 'from-orange-500 to-red-500'
  },
  {
    id: '04',
    title: 'Show Detection Report',
    description: 'Get a comprehensive report with confidence scores and manipulated areas highlighted.',
    icon: FileText,
    color: 'from-blue-500 to-cyan-500'
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Process</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How <span className="text-gradient">DeepShield</span> Works
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A step-by-step breakdown of our AI's detection process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl -z-10" />
              <div className="glass-card p-8 h-full relative overflow-hidden border border-white/5 hover:border-purple-500/50">
                <div className="absolute top-0 right-0 -mr-4 -mt-4 text-9xl font-extrabold text-white/5 group-hover:text-white/10 transition-colors pointer-events-none select-none">
                  {step.id}
                </div>
                
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${step.color} shadow-lg`}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
