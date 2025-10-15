import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Database, Cloud, BarChart3, Brain } from 'lucide-react';

const projects = [
  {
    title: 'Healthcare Data Lakehouse',
    description: 'Architected Databricks-based Lakehouse platform with Delta Lake on AWS, reducing reporting latency by 60% and enabling real-time analytics for healthcare data.',
    tech: ['Databricks', 'AWS', 'Delta Lake', 'Apache Spark', 'Python'],
    category: 'Data Engineering',
    icon: Database,
    gradient: 'from-cyan-500 to-blue-500',
    impact: '60% faster reporting'
  },
  {
    title: 'Real-Time Fraud Detection Pipeline',
    description: 'Integrated Apache Kafka and Flink for real-time fraud detection and customer event streaming, achieving 99.9% pipeline uptime.',
    tech: ['Kafka', 'Flink', 'AWS', 'Python', 'SQL'],
    category: 'Real-Time Processing',
    icon: Brain,
    gradient: 'from-blue-500 to-indigo-500',
    impact: '99.9% uptime'
  },
  {
    title: 'Multi-Cloud ETL Migration',
    description: 'Migrated legacy Hadoop clusters to GCP BigQuery and Dataproc, improving campaign reporting speed by 95% and reducing infrastructure costs by 30%.',
    tech: ['GCP', 'BigQuery', 'Dataproc', 'Apache NiFi', 'dbt'],
    category: 'Cloud Migration',
    icon: Cloud,
    gradient: 'from-indigo-500 to-purple-500',
    impact: '95% speed improvement'
  },
  {
    title: 'AI-Powered Audience Segmentation',
    description: 'Enhanced real-time data processing with dbt and Airflow for audience segmentation and feature engineering, serving 50+ stakeholders.',
    tech: ['dbt', 'Airflow', 'Python', 'ML', 'Looker'],
    category: 'AI/ML',
    icon: BarChart3,
    gradient: 'from-cyan-500 to-teal-500',
    impact: '50+ users enabled'
  },
  {
    title: 'HIPAA-Compliant Data Warehouse',
    description: 'Built unified data warehouse with Snowflake and SSIS, implementing encryption-in-transit and tokenized authentication for healthcare data.',
    tech: ['Snowflake', 'SSIS', 'SQL Server', 'Azure', 'Security'],
    category: 'Data Engineering',
    icon: Database,
    gradient: 'from-blue-500 to-cyan-500',
    impact: 'HIPAA compliant'
  },
  {
    title: 'Automated Data Quality Framework',
    description: 'Implemented Great Expectations and Deequ for automated data validation, achieving 95% test coverage and saving 15 hours per week.',
    tech: ['Great Expectations', 'Deequ', 'Monte Carlo', 'Python'],
    category: 'Data Quality',
    icon: BarChart3,
    gradient: 'from-teal-500 to-cyan-500',
    impact: '95% test coverage'
  }
];

const categories = ['All', 'Data Engineering', 'Real-Time Processing', 'Cloud Migration', 'AI/ML', 'Data Quality'];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-slate-800">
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
              Featured Projects
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Innovative data engineering solutions delivering measurable business impact
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  filter === category
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-slate-900 rounded-xl overflow-hidden border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 group"
              >
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 bg-gradient-to-br ${project.gradient} rounded-lg`}>
                      <project.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">
                      {project.impact}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-slate-800 text-cyan-300 px-3 py-1 rounded-full border border-cyan-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    {project.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-block p-8 bg-slate-900 rounded-xl border border-cyan-400/20">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to collaborate on your next project?
              </h3>
              <p className="text-slate-400 mb-6">
                Let's build something amazing together, remotely.
              </p>
              <motion.a
                href="#contact"
                className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start a Conversation
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
