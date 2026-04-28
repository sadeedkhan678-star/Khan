import { motion } from 'motion/react';
import { Layout, FileText, Monitor, Globe, PenTool, ExternalLink } from 'lucide-react';

const services = [
  {
    title: 'MS Office Expert',
    desc: 'Intensive courses in Word, Excel, and PowerPoint. From basic formatting to advanced data analysis.',
    icon: FileText,
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    emoji: '📊'
  },
  {
    title: 'Fiverr Mastery',
    desc: 'Master the basics of Fiverr and Upwork. Learn how to create profiles, bid on projects, and manage clients.',
    icon: Monitor,
    color: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    emoji: '🚀'
  },
  {
    title: 'Web Basics',
    desc: 'Introduction to website development. Learn the fundamentals of HTML, CSS, and setting up your first site.',
    icon: Globe,
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    emoji: '💻'
  },
  {
    title: 'CV Designing',
    desc: 'Professional CV and Resume designing services to help you stand out with modern, ATS-friendly layouts.',
    icon: PenTool,
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
    emoji: '🎨'
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4"
          >
            Capabilities
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Premium Training Services
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="sleek-card group"
            >
              <div className={`w-12 h-12 rounded-xl ${service.color} ${service.iconColor} flex items-center justify-center mb-5 text-xl font-bold`}>
                {service.emoji}
              </div>
              <h4 className="text-sm font-bold text-blue-900 uppercase tracking-wider mb-3">{service.title}</h4>
              <p className="text-slate-500 leading-relaxed text-xs mb-6">
                {service.desc}
              </p>
              <a href="#contact" className="text-[11px] font-bold text-blue-600 underline">
                Enquire Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
