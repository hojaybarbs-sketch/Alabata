import { motion } from "motion/react";

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-alabasta-fg text-alabasta-bg">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-8"
        >
          Book a 1:1 <br />
          <span className="text-alabasta-accent">Consultation.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
        >
          Ready to take the next step? Schedule a personalized consultation with our experts to discuss your goals and how we can help you achieve them.
        </motion.p>
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-4 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input 
            type="text" 
            placeholder="Your Name" 
            className="w-full px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-alabasta-accent transition-colors"
          />
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-alabasta-accent transition-colors"
          />
          <button 
            type="submit"
            className="w-full px-6 py-4 mt-4 bg-alabasta-accent text-white font-medium rounded-full hover:bg-white hover:text-alabasta-fg transition-colors duration-300"
          >
            Schedule Now
          </button>
        </motion.form>
      </div>
    </section>
  );
}
