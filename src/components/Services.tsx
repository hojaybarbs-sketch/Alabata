import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const offerings = [
  "Brand Strategy & Identity",
  "Digital Marketing & Campaigns",
  "Content Creation & Production",
  "Web & App Development",
  "Creative Direction",
  "Social Media Management"
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-alabasta-bg text-alabasta-fg">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter"
          >
            Our <span className="text-alabasta-accent">Services.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-alabasta-muted max-w-2xl"
          >
            Comprehensive solutions designed to elevate your brand and drive meaningful engagement.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offerings.map((offering, index) => (
            <motion.div
              key={offering}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-8 rounded-3xl bg-gray-50 border border-alabasta-border hover:border-alabasta-accent transition-colors duration-300"
            >
              <CheckCircle2 className="text-alabasta-accent w-8 h-8 flex-shrink-0" />
              <span className="text-2xl font-medium">{offering}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
