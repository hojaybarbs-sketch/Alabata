import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-32 px-6 bg-alabasta-bg text-alabasta-fg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col justify-between">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none"
            >
              We Build <br />
              <span className="text-alabasta-accent">Worlds.</span>
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-12 lg:mt-0"
            >
              <a href="#contact" className="group inline-flex items-center gap-4 text-xl font-bold uppercase tracking-wide">
                <span className="border-b-2 border-alabasta-fg group-hover:border-alabasta-accent transition-colors">
                  Start a project
                </span>
                <div className="w-12 h-12 rounded-full bg-alabasta-fg text-alabasta-bg flex items-center justify-center group-hover:bg-alabasta-accent group-hover:text-white transition-colors transform group-hover:rotate-45 duration-300">
                  <ArrowUpRight size={24} />
                </div>
              </a>
            </motion.div>
          </div>

          <div className="space-y-8 text-lg md:text-2xl font-medium leading-relaxed text-alabasta-muted">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Alabasta is not just an agency. We are a 360° creative technology powerhouse. We exist at the bleeding edge where culture meets code.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              By fusing music, fashion, entertainment, and talent with next-generation tech, we empower the creator economy to scale without limits.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              From immersive digital experiences to talent incubation, we architect the future of how audiences consume and interact with brands.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
