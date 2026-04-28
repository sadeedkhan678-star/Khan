import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Monitor, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[500px] flex items-center pt-14 overflow-hidden gradient-hero text-white">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-400 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-400/20 text-blue-100 text-[10px] uppercase tracking-widest font-bold border border-blue-400/30 mb-6"
            >
              Available for Hire
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-none mb-4">
              Sadeed Khan
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 font-medium opacity-90 mb-2">
              Freelance Computer Instructor & Digital Skills Trainer
            </p>
            <p className="text-sm text-blue-200/80 mb-10 italic max-w-lg">
              "Helping people learn technology and earn online"
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-900 px-6 py-3 rounded-lg font-bold text-sm shadow-xl flex items-center justify-center gap-2"
              >
                Hire Me Now <ArrowRight size={16} />
              </motion.a>
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border border-white/30 text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                View Portfolio <ChevronRight size={16} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex justify-end"
          >
            <div className="w-80 h-72 bg-white/5 rounded-t-3xl border-x border-t border-white/20 backdrop-blur-md flex items-center justify-center relative overflow-hidden group">
               <div className="text-white/10 text-9xl font-black group-hover:scale-110 transition-transform duration-700">SK</div>
               <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
               <div className="absolute bottom-6 left-6 right-6 text-xs text-white/40 text-center uppercase tracking-[0.2em]">Instructor Portrait</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
