import { motion } from 'motion/react';
import { Facebook, Linkedin, Twitter, Github, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <span className="text-2xl font-bold tracking-tighter text-blue-900">
              SADEED<span className="text-blue-500 font-light">KHAN</span>
            </span>
            <p className="mt-4 text-slate-500 text-sm max-w-xs leading-relaxed">
              Empowering individuals with modern digital skills and professional computer training.
            </p>
          </div>

          <div className="flex gap-4">
            {[Facebook, Linkedin, Twitter, Github].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
            © {currentYear} Sadeed Khan. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-400 text-xs font-medium uppercase tracking-widest">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> byadeed Khan
          </div>
        </div>
      </div>
    </footer>
  );
}
