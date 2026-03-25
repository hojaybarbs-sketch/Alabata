import { cn } from "../lib/utils";

export function Marquee() {
  const items = [
    "Music",
    "Fashion",
    "Entertainment",
    "Talent",
    "Creator Economy",
    "Tech",
  ];

  return (
    <div className="relative flex overflow-hidden bg-alabasta-accent py-6 border-y border-alabasta-border">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className={cn(
              "mx-8 text-4xl md:text-6xl font-display font-black uppercase tracking-tighter text-alabasta-fg",
              i % 2 === 0 ? "text-opacity-100" : "text-opacity-50 stroke-text"
            )}
          >
            {item} <span className="text-white ml-8">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
