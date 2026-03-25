import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-alabasta-accent/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-indigo-500/10 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-alabasta-border bg-white/50 backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-alabasta-accent animate-pulse" />
          <span className="text-xs font-medium tracking-wider uppercase text-alabasta-muted">
            The New Era of Creative Tech
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter text-alabasta-fg mb-6 max-w-6xl"
        >
          We're Building The <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-alabasta-fg via-alabasta-fg to-alabasta-muted">
            Creative Plexus
          </span> <br />
          For Black And African Creatives.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-lg md:text-xl text-alabasta-muted font-medium mb-12"
        >
          Alabasta is a 360° creative tech company at the intersection of music, fashion, entertainment, talent, and the creator economy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#work"
            className="px-8 py-4 bg-alabasta-fg text-alabasta-bg font-semibold rounded-full hover:bg-alabasta-accent hover:text-white transition-all duration-300 w-full sm:w-auto"
          >
            Explore Our Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-transparent border border-alabasta-border text-alabasta-fg font-semibold rounded-full hover:border-alabasta-fg transition-all duration-300 w-full sm:w-auto"
          >
            Partner With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
