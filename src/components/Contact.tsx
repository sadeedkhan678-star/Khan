import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      alert('Message sent successfully! (Demo)');
      setIsSubmitting(false);
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sleek-dark rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          <div className="grid lg:grid-cols-2">
            {/* Contact Info */}
            <div className="p-10 lg:p-16 text-white">
              <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wider mb-8">Contact & Hire</h3>
              <h2 className="text-4xl font-extrabold tracking-tight mb-10 leading-tight">
                Let's Build Something <br /> Amazing Together.
              </h2>

              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">📞</div>
                  <div>
                    <div className="text-[10px] opacity-50 font-bold uppercase tracking-widest">Phone</div>
                    <div className="text-sm font-bold">+92 327 6509882</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">📧</div>
                  <div>
                    <div className="text-[10px] opacity-50 font-bold uppercase tracking-widest">Email</div>
                    <div className="text-sm font-bold">sadeedkhan678@gmail.com</div>
                  </div>
                </div>

                <a 
                  href="https://wa.me/923276509882"
                  className="w-full bg-[#25d366] text-white py-4 rounded-xl text-sm font-bold shadow-lg shadow-green-900/20 flex items-center justify-center gap-3 mt-8 hover:scale-[1.02] transition-transform"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-10 lg:p-16 border-l border-white/5">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-blue-500 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-blue-500 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    placeholder="How can I help you?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-blue-500 transition-all resize-none font-medium"
                  ></textarea>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white rounded-xl px-6 py-4 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 hover:bg-blue-500 transition-all disabled:opacity-50"
                  type="submit"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={16} />
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
