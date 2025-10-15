import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Target, Zap } from 'lucide-react';

const milestones = [
  {
    year: '2022 - Present',
    company: 'Contino',
    role: 'Senior Data Engineer',
    highlights: [
      'Reduced reporting latency by 60% with Databricks Lakehouse',
      'Achieved 99.9% pipeline uptime with Kafka & Flink',
      '95% automated test coverage implementation'
    ]
  },
  {
    year: '2018 - 2022',
    company: 'LYFE Marketing',
    role: 'Senior Data & AI Engineer',
    highlights: [
      'Improved campaign reporting speed by 95%',
      'Reduced platform maintenance by 30%',
      'Enhanced self-service data access for 50+ users'
    ]
  },
  {
    year: '2016 - 2018',
    company: 'Transcure',
    role: 'Cloud Data Engineer',
    highlights: [
      'Automated ETL workflows reducing manual time by 80%',
      'Improved sales forecasting accuracy by 25%',
      'Built unified data warehouse with Snowflake'
    ]
  }
];

const skills = [
  { name: 'Python & SQL', level: 95, color: 'from-cyan-500 to-blue-500' },
  { name: 'Cloud Architecture (AWS/GCP/Azure)', level: 92, color: 'from-blue-500 to-indigo-500' },
  { name: 'ETL & Data Pipelines', level: 98, color: 'from-cyan-500 to-teal-500' },
  { name: 'Databricks & Spark', level: 90, color: 'from-blue-500 to-cyan-500' },
  { name: 'Healthcare Data (HL7/X12)', level: 88, color: 'from-indigo-500 to-blue-500' },
  { name: 'DevOps & CI/CD', level: 85, color: 'from-teal-500 to-cyan-500' }
];

function SkillBar({ name, level, color, delay }: any) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-slate-300 font-medium">{name}</span>
        <span className="text-cyan-400 font-semibold">{level}%</span>
      </div>
      <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              About Me
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Passionate about building cloud-native data ecosystems that empower remote teams
              to make data-driven decisions at scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Award, title: 'Expertise', text: '9+ years in data engineering across SaaS, healthcare, and fintech' },
              { icon: Target, title: 'Focus', text: 'Healthcare data formats (HL7, X12) and HIPAA compliance' },
              { icon: Zap, title: 'Impact', text: 'Delivered solutions improving efficiency by up to 95%' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-slate-800 p-6 rounded-xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300"
              >
                <item.icon className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full" />
                Career Journey
              </h3>
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="relative pl-8 border-l-2 border-cyan-400/30"
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-cyan-400 rounded-full" />
                    <div className="text-cyan-400 font-semibold mb-1">{milestone.year}</div>
                    <div className="text-xl font-bold text-white mb-1">{milestone.role}</div>
                    <div className="text-slate-400 mb-3">{milestone.company}</div>
                    <ul className="space-y-2">
                      {milestone.highlights.map((highlight, i) => (
                        <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                          <span className="text-cyan-400 mt-1">▹</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full" />
                Core Competencies
              </h3>
              <div className="bg-slate-800 p-8 rounded-xl border border-cyan-400/20">
                {skills.map((skill, index) => (
                  <SkillBar
                    key={index}
                    name={skill.name}
                    level={skill.level}
                    color={skill.color}
                    delay={index * 0.1}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
