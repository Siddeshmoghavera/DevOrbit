import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Product Manager at TechFlow',
    content: 'The DevOrbit team transformed our vision into a stunning reality. Their attention to detail and commitment to quality are unmatched. Highly recommended for any complex web project.',
    avatar: 'https://picsum.photos/seed/sarah/150/150',
  },
  {
    name: 'Michael Chen',
    role: 'Founder of DataSync',
    content: 'An exceptional agency that not only writes clean code but also understands the business goals behind the features. The data analytics dashboard they built for us was a game-changer.',
    avatar: 'https://picsum.photos/seed/michael/150/150',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Creative Director',
    content: 'Working with DevOrbit was a breeze. They perfectly captured our brand identity in the UI/UX design and delivered a seamless, responsive website ahead of schedule.',
    avatar: 'https://picsum.photos/seed/emily/150/150',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4"
          >
            Client <span className="text-gradient">Testimonials</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-brand-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl relative group hover:border-brand-500/50 transition-all"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-500/20 group-hover:text-brand-500/40 transition-colors" />
              <p className="text-slate-600 dark:text-slate-400 italic mb-8 relative z-10">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-500/50"
                />
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
