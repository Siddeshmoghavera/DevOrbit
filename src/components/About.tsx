import { motion } from 'motion/react';
import { Code2, Smartphone, Layout, Rocket } from 'lucide-react';

const highlights = [
  {
    icon: <Code2 className="w-6 h-6 text-brand-500" />,
    title: 'Web Engineering',
    desc: 'Scalable, secure, and high-performance web platforms.',
  },
  {
    icon: <Smartphone className="w-6 h-6 text-blue-500" />,
    title: 'Mobile Apps',
    desc: 'Native and cross-platform mobile experiences.',
  },
  {
    icon: <Layout className="w-6 h-6 text-pink-500" />,
    title: 'Product Design',
    desc: 'User-centric UI/UX design that drives engagement.',
  },
  {
    icon: <Rocket className="w-6 h-6 text-purple-500" />,
    title: 'Startup Scaling',
    desc: 'MVP development and technical consulting for growth.',
  },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4"
          >
            About <span className="text-gradient">Us</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-brand-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-display font-semibold text-slate-800 dark:text-slate-200">
              Your Digital Product Agency
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Welcome to DevOrbit. We are a passionate team of developers, designers, and strategists dedicated to building digital products that matter. We specialize in creating scalable, efficient, and visually appealing web and mobile applications for startups and enterprises alike.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Our journey is fueled by a desire to solve complex problems and deliver exceptional user experiences. From the initial concept to the final deployment, we partner with our clients to turn their boldest ideas into reality, leveraging the latest technologies to stay ahead in the ever-evolving tech landscape.
            </p>
            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
              >
                Work With Us
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-6 rounded-2xl hover:border-brand-500/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
