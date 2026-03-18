import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Fintech Mobile App',
    category: 'Mobile',
    desc: 'A secure and intuitive personal finance and investment tracking application.',
    tech: ['React Native', 'Node.js', 'PostgreSQL'],
    demo: '#',
    image: 'https://picsum.photos/seed/fintech/800/600',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    category: 'Web',
    desc: 'A high-conversion headless e-commerce storefront with real-time inventory.',
    tech: ['Next.js', 'Shopify', 'Tailwind CSS'],
    demo: '#',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
  },
  {
    id: 3,
    title: 'Healthcare Portal',
    category: 'Web',
    desc: 'HIPAA-compliant patient management and telemedicine platform.',
    tech: ['React', 'Python', 'AWS'],
    demo: '#',
    image: 'https://picsum.photos/seed/health/800/600',
  },
  {
    id: 4,
    title: 'AI Content Generator',
    category: 'AI/ML',
    desc: 'SaaS platform leveraging LLMs to generate marketing copy at scale.',
    tech: ['Vue.js', 'FastAPI', 'OpenAI'],
    demo: '#',
    image: 'https://picsum.photos/seed/ai/800/600',
  },
];

const categories = ['All', 'Web', 'Mobile', 'AI/ML'];

export function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4"
          >
            Our <span className="text-gradient">Portfolio</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-brand-500 mx-auto rounded-full mb-8"
          ></motion.div>

          {/* Filters */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === cat
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl overflow-hidden group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                    <a
                      href={project.demo}
                      className="px-6 py-3 bg-brand-500 hover:bg-brand-600 rounded-full text-white transition-colors shadow-lg shadow-brand-500/30 flex items-center gap-2 font-medium"
                      title="View Case Study"
                    >
                      View Case Study
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <span className="px-3 py-1 text-xs font-semibold bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
