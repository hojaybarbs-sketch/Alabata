import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Talent Management", href: "#talent" },
    { name: "Academy", href: "#academy" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-alabasta-bg/80 backdrop-blur-md border-b border-alabasta-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="text-2xl font-display font-bold tracking-tighter uppercase">
          Alabasta<span className="text-alabasta-accent">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-alabasta-muted hover:text-alabasta-fg transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2.5 bg-alabasta-fg text-alabasta-bg font-medium text-sm rounded-full hover:bg-alabasta-accent hover:text-white transition-all duration-300"
          >
            Book a 1:1 consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-alabasta-fg p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-alabasta-bg border-b border-alabasta-border p-6 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-display font-medium text-alabasta-fg"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-4 px-6 py-4 bg-alabasta-fg text-alabasta-bg font-medium text-center rounded-full"
          >
            Book a 1:1 consultation
          </a>
        </motion.div>
      )}
    </nav>
  );
}
