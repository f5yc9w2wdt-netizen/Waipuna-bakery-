import { motion } from "motion/react";

export default function ScrollingMarquee() {
  const marqueeItems = Array(12).fill([
    "PIES", "FRESH BREAD", "COFFEE", "DOUGHNUTS", "DAILY BAKES"
  ]).flat();

  return (
    <div className="relative w-full bg-bakery-brown text-bakery-cream overflow-hidden py-3 border-y border-bakery-gold/30">
      {/* Decorative inner dotted border */}
      <div className="absolute inset-x-0 top-1 border-t border-dashed border-bakery-gold/20" />
      <div className="absolute inset-x-0 bottom-1 border-b border-dashed border-bakery-gold/20" />
      
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          className="flex space-x-12 px-6"
          animate={{ x: [0, -1920] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35,
          }}
        >
          {marqueeItems.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-6 text-sm font-medium tracking-widest font-mono">
              <span className="text-bakery-cream select-none">{item}</span>
              <span className="text-bakery-gold select-none">★</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
