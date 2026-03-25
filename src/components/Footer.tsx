import { motion } from "motion/react";
import { ArrowUpRight, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-alabasta-bg text-alabasta-fg pt-32 pb-12 px-6 border-t border-alabasta-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-none mb-8"
            >
              Let's <br />
              <span className="text-alabasta-accent">Create.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-alabasta-muted max-w-md"
            >
              Ready to build the future of culture? Drop us a line and let's make some noise.
            </motion.p>
          </div>

          <div className="flex flex-col justify-end">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="border-b border-alabasta-border pb-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-transparent text-xl md:text-2xl font-display font-medium focus:outline-none placeholder-alabasta-muted"
                />
              </div>
              <div className="border-b border-alabasta-border pb-4">
                <input
                  type="text"
                  placeholder="Tell us about your project"
                  className="w-full bg-transparent text-xl md:text-2xl font-display font-medium focus:outline-none placeholder-alabasta-muted"
                />
              </div>
              <button
                type="submit"
                className="group flex items-center gap-3 text-lg font-bold uppercase tracking-wider text-alabasta-accent hover:text-alabasta-fg transition-colors pt-4"
              >
                Send Message
                <div className="w-10 h-10 rounded-full border border-alabasta-accent flex items-center justify-center group-hover:border-alabasta-fg transition-colors">
                  <ArrowUpRight size={20} />
                </div>
              </button>
            </motion.form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-alabasta-border text-alabasta-muted">
          <div className="text-sm font-medium uppercase tracking-wider">
            &copy; {new Date().getFullYear()} Alabasta. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-alabasta-fg transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-alabasta-fg transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-alabasta-fg transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-alabasta-fg transition-colors"><Youtube size={20} /></a>
          </div>
          
          <div className="flex gap-6 text-sm font-medium uppercase tracking-wider">
            <a href="#" className="hover:text-alabasta-fg transition-colors">Privacy</a>
            <a href="#" className="hover:text-alabasta-fg transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
