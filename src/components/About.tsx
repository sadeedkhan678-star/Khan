import { motion } from 'motion/react';
import { CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '5+', icon: Briefcase },
    { label: 'Students Trained', value: '500+', icon: GraduationCap },
    { label: 'IT Certifications', value: '10+', icon: Award },
    { label: 'Digital Skills', value: '15+', icon: CheckCircle2 },
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3 relative"
          >
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full min-h-[300px] flex flex-col justify-center">
              <h3 className="text-blue-900 font-bold text-sm uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">About Me</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Expert IT educator with a passion for bridging the digital divide. Specializing in MS Office mastery, freelancing roadmaps, and modern web basics. Dedicated to empowering students to launch remote careers and master technical tools with ease.
              </p>
              <div className="mt-8 space-y-3 text-xs font-semibold text-slate-500">
                <div className="flex justify-between border-b border-slate-50 pb-2">
                  <span>Experience</span>
                  <span className="text-blue-600">5+ Years</span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-2">
                  <span>Students Taught</span>
                  <span className="text-blue-600">500+</span>
                </div>
                <div className="flex justify-between">
                  <span>Location</span>
                  <span className="text-blue-600">Pakistan / Remote</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-2/3"
          >
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">Introduction</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
              Passionate about Empowering <br /> Through Technology.
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl">
              I translate complex IT concepts into practical, easy-to-learn skills. My mission is to give you the tools needed to succeed in the modern digital landscape.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3">
                    <stat.icon size={20} />
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900">{stat.value}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
