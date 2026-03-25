import { motion } from "motion/react";
import { Music, Shirt, Film, Users, Code, Zap } from "lucide-react";

const services = [
  {
    title: "Music & Audio",
    description: "Sonic branding, immersive audio experiences, and artist development in the digital age.",
    icon: Music,
    bgClass: "bg-blue-500/10",
    textClass: "text-blue-500",
  },
  {
    title: "Fashion Tech",
    description: "Digital wearables, AR try-ons, and e-commerce innovations for modern fashion brands.",
    icon: Shirt,
    bgClass: "bg-purple-500/10",
    textClass: "text-purple-500",
  },
  {
    title: "Entertainment",
    description: "Interactive storytelling, virtual events, and next-gen content production.",
    icon: Film,
    bgClass: "bg-pink-500/10",
    textClass: "text-pink-500",
  },
  {
    title: "Talent Strategy",
    description: "Incubating creators, managing digital IP, and building sustainable personal brands.",
    icon: Users,
    bgClass: "bg-orange-500/10",
    textClass: "text-orange-500",
  },
  {
    title: "Creator Economy",
    description: "Monetization platforms, community building tools, and Web3 integrations.",
    icon: Zap,
    bgClass: "bg-yellow-500/10",
    textClass: "text-yellow-500",
  },
  {
    title: "Creative Tech",
    description: "Custom web apps, AI integrations, and spatial computing solutions.",
    icon: Code,
    bgClass: "bg-green-500/10",
    textClass: "text-green-500",
  },
];

export function Academy() {
  return (
    <section id="academy" className="py-32 px-6 bg-alabasta-bg text-alabasta-fg">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter"
          >
            Our <span className="text-alabasta-accent">Academy.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-alabasta-muted max-w-2xl"
          >
            A holistic approach to building the future of culture. We blend creativity with cutting-edge technology.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl bg-gray-50 border border-alabasta-border hover:border-alabasta-accent transition-colors duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-alabasta-accent/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-alabasta-accent/20 transition-colors" />
              
              <div className={`w-14 h-14 rounded-2xl ${service.bgClass} flex items-center justify-center mb-8`}>
                <service.icon className={`w-7 h-7 ${service.textClass}`} />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-alabasta-muted leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
