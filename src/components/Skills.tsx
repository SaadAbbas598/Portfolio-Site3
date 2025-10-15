import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Database, Cloud, Code, Lock, GitBranch, LineChart, Workflow, Brain } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming & Scripting',
    icon: Code,
    gradient: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'SQL & T-SQL', level: 98 },
      { name: 'JavaScript', level: 85 },
      { name: 'Scala', level: 80 }
    ]
  },
  {
    title: 'Cloud Platforms',
    icon: Cloud,
    gradient: 'from-blue-500 to-indigo-500',
    skills: [
      { name: 'AWS', level: 92 },
      { name: 'Azure', level: 90 },
      { name: 'GCP', level: 88 },
      { name: 'Databricks', level: 95 }
    ]
  },
  {
    title: 'Data Engineering',
    icon: Database,
    gradient: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'Apache Kafka', level: 90 },
      { name: 'Apache Spark', level: 92 },
      { name: 'Airflow', level: 88 },
      { name: 'dbt', level: 85 }
    ]
  },
  {
    title: 'ML & AI',
    icon: Brain,
    gradient: 'from-cyan-500 to-teal-500',
    skills: [
      { name: 'MLOps', level: 82 },
      { name: 'Feature Engineering', level: 88 },
      { name: 'Model Deployment', level: 80 },
      { name: 'A/B Testing', level: 85 }
    ]
  },
  {
    title: 'DevOps & Version Control',
    icon: GitBranch,
    gradient: 'from-teal-500 to-cyan-500',
    skills: [
      { name: 'Git & GitLab', level: 90 },
      { name: 'CI/CD Pipelines', level: 88 },
      { name: 'Azure DevOps', level: 85 },
      { name: 'Jenkins', level: 82 }
    ]
  },
  {
    title: 'BI & Visualization',
    icon: LineChart,
    gradient: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'Power BI', level: 90 },
      { name: 'Looker', level: 88 },
      { name: 'Tableau', level: 85 },
      { name: 'Superset', level: 80 }
    ]
  },
  {
    title: 'Data Governance',
    icon: Lock,
    gradient: 'from-indigo-500 to-blue-500',
    skills: [
      { name: 'HIPAA Compliance', level: 95 },
      { name: 'Data Cataloging', level: 88 },
      { name: 'Unity Catalog', level: 85 },
      { name: 'Metadata Mgmt', level: 82 }
    ]
  },
  {
    title: 'Healthcare Data',
    icon: Workflow,
    gradient: 'from-purple-500 to-indigo-500',
    skills: [
      { name: 'HL7 Integration', level: 90 },
      { name: 'X12 (835/837)', level: 88 },
      { name: 'Healthcare Modeling', level: 85 },
      { name: 'FHIR', level: 80 }
    ]
  }
];

function SkillCategory({ category, index, isInView }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-slate-900 rounded-xl p-6 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 group"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 bg-gradient-to-br ${category.gradient} rounded-lg group-hover:scale-110 transition-transform`}>
          <category.icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
          {category.title}
        </h3>
      </div>

      <div className="space-y-4">
        {category.skills.map((skill: any, i: number) => (
          <div key={i}>
            <div className="flex justify-between mb-2">
              <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
              <span className="text-cyan-400 text-sm font-semibold">{skill.level}%</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${category.gradient} rounded-full`}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 1.5, delay: index * 0.1 + i * 0.1, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              Technical Expertise
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Comprehensive skill set spanning the entire data engineering ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {skillCategories.map((category, index) => (
              <SkillCategory
                key={index}
                category={category}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-8 border border-cyan-400/20"
          >
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">15+</div>
                <div className="text-slate-400">Technologies</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">Multi-Cloud</div>
                <div className="text-slate-400">Expertise</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">100%</div>
                <div className="text-slate-400">Remote Ready</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">HIPAA</div>
                <div className="text-slate-400">Certified</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-slate-400 mb-4">
              Continuously learning and adapting to emerging technologies
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Real-Time Processing', 'Data Mesh', 'MLOps', 'Cloud-Native', 'Serverless', 'Event-Driven'].map((tech, i) => (
                <motion.span
                  key={i}
                  className="px-4 py-2 bg-slate-800 text-cyan-400 rounded-full text-sm border border-cyan-400/30"
                  whileHover={{ scale: 1.1, borderColor: 'rgb(34 211 238)' }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
