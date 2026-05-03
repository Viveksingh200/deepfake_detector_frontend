import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");

    try {
      await emailjs.sendForm(
        "service_ct0zx8b",
        "template_sr21o9a",
        formRef.current,
        "LTjmpNG4mG3h7V9o7"
      );

      setSuccess("Message sent successfully!");
      formRef.current.reset();
    } catch (error) {
      console.log(error);
      setSuccess("Failed to send message.");
    }

    setLoading(false);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-purple-900/10 to-transparent -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Let's build a <span className="text-gradient">safer internet</span> together.
            </h2>

            <p className="text-slate-400 text-lg mb-8">
              Whether you have a question about features, trials, pricing,
              need a demo, or anything else.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">Email Us</h4>
                  <p className="text-sm">hello@deepshield.ai</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-pink-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">Live Chat</h4>
                  <p className="text-sm">Available 9am-5pm EST</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10"
          >
            <form
  ref={formRef}
  onSubmit={sendEmail}
  className="space-y-6"
>
  <div>
    <label className="block text-sm font-medium text-slate-400 mb-2">
      Full Name
    </label>

    <input
      type="text"
      name="name"
      required
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
      placeholder="John Doe"
    />
  </div>

  <div>
    <label className="block text-sm font-medium text-slate-400 mb-2">
      Email
    </label>

    <input
      type="email"
      name="Email"
      required
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
      placeholder="john@company.com"
    />
  </div>

  <div>
    <label className="block text-sm font-medium text-slate-400 mb-2">
      Message
    </label>

    <textarea
      rows="4"
      name="Message"
      required
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
      placeholder="How can we help you?"
    ></textarea>
  </div>

  <button
    type="submit"
    disabled={loading}
    className="w-full bg-gradient-glow text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2"
  >
    {loading ? "Sending..." : "Send Message"}
    <Send className="w-4 h-4" />
  </button>

  {success && (
    <p className="text-center text-sm text-green-400">
      {success}
    </p>
  )}
</form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;