import { motion } from 'motion/react';

const skills = [
  { name: 'Microsoft Word', level: 95 },
  { name: 'Microsoft Excel', level: 90 },
  { name: 'Microsoft PowerPoint', level: 85 },
  { name: 'Freelancing (Fiverr/Upwork)', level: 80 },
  { name: 'Digital Teaching', level: 95 },
  { name: 'CV Designing', level: 90 },
];

const experiences = [
  {
    role: 'Lead IT Instructor',
    company: 'Tech Academy',
    period: '2022 - Present',
    desc: 'Leading a team of trainers and delivering advanced MS Office workshops to over 200+ students per batch.'
  },
  {
    role: 'Freelance Computer Trainer',
    company: 'Self-Employed',
    period: '2020 - 2022',
    desc: 'Provided customized online training sessions for beginners looking to start their digital careers.'
  },
  {
    role: 'Graphic & CV Designer',
    company: 'Freelance Bureau',
    period: '2019 - 2020',
    desc: 'Managed a small team of designers creating professional identities and resumes for global clients.'
  }
];

export default function ExperienceSkills() {
  return (
    <section id="skills" className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
          >
            <h3 className="text-blue-900 font-bold text-sm uppercase tracking-wider border-b border-slate-100 pb-2 mb-6">Professional Skills</h3>
            
            <div className="space-y-6">
              {skills.map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-bold">
                    <span className="text-slate-700 uppercase tracking-wide">{skill.name}</span>
                    <span className="text-blue-600">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-blue-900 font-bold text-sm uppercase tracking-wider border-b border-slate-200 pb-2 mb-8">Working Timeline</h3>

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-slate-200">
                  <div className="absolute top-1.5 -left-[7px] w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-1">
                    {exp.period}
                  </span>
                  <h4 className="text-lg font-extrabold text-slate-900 mb-1">{exp.role}</h4>
                  <p className="text-slate-500 text-xs font-semibold mb-3">{exp.company}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
