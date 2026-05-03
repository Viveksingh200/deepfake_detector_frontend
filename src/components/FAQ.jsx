import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How accurate is the DeepShield AI detection?",
    answer: "Our models have been trained on millions of images and achieve over 99.2% accuracy on known datasets. However, as generative AI evolves, we continuously update our models to detect the newest manipulation techniques."
  },
  {
    question: "What image formats are supported?",
    answer: "We currently support JPG, PNG, WEBP, and BMP formats. The maximum file size for a single upload is 10MB."
  },
  {
    question: "Is my uploaded data kept private?",
    answer: "Yes, absolutely. We use end-to-end encryption. Images are processed in memory and immediately deleted from our servers unless you explicitly choose to save them to your Detection History."
  },
  {
    question: "Can I integrate DeepShield into my own app?",
    answer: "Yes! We offer a robust REST API for developers. You can find our documentation in the dashboard once you sign up for a Pro or Enterprise plan."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 relative bg-[#0b0c10]/30 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-card rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-semibold text-white text-lg">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-purple-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-slate-400 text-base border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
