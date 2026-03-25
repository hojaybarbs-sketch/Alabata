import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Neon Soundscapes",
    category: "Music & Tech",
    image: "https://picsum.photos/seed/neon/1200/800",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    title: "Digital Runway",
    category: "Fashion AR",
    image: "https://picsum.photos/seed/fashion/800/800",
    colSpan: "col-span-1",
  },
  {
    title: "Creator Hub",
    category: "Web3 Platform",
    image: "https://picsum.photos/seed/creator/800/800",
    colSpan: "col-span-1",
  },
  {
    title: "Virtual Idol",
    category: "Entertainment",
    image: "https://picsum.photos/seed/idol/1200/800",
    colSpan: "col-span-1 md:col-span-2",
  },
];

export function TalentManagement() {
  return (
    <section id="talent" className="py-32 px-6 bg-alabasta-bg text-alabasta-fg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter"
          >
            <span className="text-alabasta-accent">Talent Management.</span>
          </motion.h2>
          
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            href="#all-work"
            className="group flex items-center gap-3 text-lg font-medium uppercase tracking-wider hover:text-alabasta-accent transition-colors"
          >
            View All Projects
            <div className="w-10 h-10 rounded-full border border-alabasta-fg flex items-center justify-center group-hover:border-alabasta-accent transition-colors">
              <ArrowUpRight size={20} />
            </div>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl aspect-[4/3] md:aspect-auto md:h-[500px] ${project.colSpan}`}
            >
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-alabasta-accent font-medium uppercase tracking-wider text-sm mb-2">
                  {project.category}
                </p>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
