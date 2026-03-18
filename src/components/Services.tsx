import { motion } from 'motion/react';
import { MonitorSmartphone, Smartphone, PenTool, Cloud } from 'lucide-react';

const services = [
  {
    icon: <MonitorSmartphone className="w-8 h-8" />,
    title: 'Web App Development',
    desc: 'Custom, responsive web applications built with modern frameworks like React, Next.js, and Vue.',
    color: 'text-brand-500',
    bg: 'bg-brand-500/10',
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: 'Mobile App Development',
    desc: 'High-performance native and cross-platform mobile apps for iOS and Android.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: <PenTool className="w-8 h-8" />,
    title: 'UI/UX Design',
    desc: 'Intuitive, engaging, and accessible user interfaces designed to maximize user retention.',
    color: 'text-pink-500',
    bg: 'bg-pink-500/10',
  },
  {
    icon: <Cloud className="w-8 h-8" />,
    title: 'Cloud & API Solutions',
    desc: 'Robust backend architectures, REST/GraphQL APIs, and scalable cloud infrastructure.',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-brand-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-8 rounded-2xl text-center group hover:border-brand-500/50 transition-all"
            >
              <div
                className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6 ${service.bg} ${service.color} group-hover:scale-110 transition-transform`}
              >
                {service.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
