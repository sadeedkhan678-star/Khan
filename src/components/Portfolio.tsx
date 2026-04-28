import { motion } from 'motion/react';
import { Eye, ExternalLink, Image as ImageIcon } from 'lucide-react';

const projects = [
  {
    title: 'Professional Resume Design',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=400',
    desc: 'Customized ATS-friendly CV design for an IT professional.'
  },
  {
    title: 'Advanced Excel Dashboard',
    category: 'Consulting',
    image: 'https://images.unsplash.com/photo-1551288049-bbda4e32f71f?auto=format&fit=crop&q=80&w=400',
    desc: 'Sales performance tracking dashboard with interactive charts.'
  },
  {
    title: 'Social Media Branding',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=400',
    desc: 'Complete brand identity for a local digital agency.'
  },
  {
    title: 'Student Training Material',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=400',
    desc: 'Comprehensive MS Office guide for beginners.'
  },
  {
    title: 'Freelance Profile Setup',
    category: 'Freelancing',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400',
    desc: 'Optimized Upwork profile that secured 3 high-ticket clients.'
  },
  {
    title: 'Presentation Slide Deck',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=400',
    desc: 'Modern pitch deck for a digital startup presentation.'
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4"
          >
            Portfolio Highlights
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Showcasing Recent Projects
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-slate-100 rounded-2xl overflow-hidden aspect-video flex items-center justify-center cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/80 transition-all duration-300 flex flex-col items-center justify-center p-6 text-center">
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <h4 className="text-white font-bold text-sm mb-1">{project.title}</h4>
                  <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
           <span className="text-xs text-slate-500 font-medium mb-2 md:mb-0">Interested in seeing more custom training materials?</span>
           <button className="text-blue-600 text-[11px] font-bold underline uppercase tracking-widest">Request Sample Pack</button>
        </div>
      </div>
    </section>
  );
}
