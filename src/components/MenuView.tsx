import { motion, useReducedMotion } from "motion/react";
import { MENU_DATA } from "../data";
import { Coffee, Flame, Heart, Sparkles, Star } from "lucide-react";

export default function MenuView() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1.0,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      
      {/* Editorial Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-1 text-bakery-red bg-bakery-red/5 px-3 py-1 rounded-full border border-bakery-red/10">
          <Star className="w-3.5 h-3.5 fill-bakery-red" />
          <span className="font-mono text-[10px] uppercase tracking-widest font-bold">Waipuna Fresh Board</span>
        </div>
        
        <h1 className="font-serif text-4xl sm:text-5xl font-black text-bakery-brown tracking-tight">
          The Daily Bakery Menu
        </h1>
        <p className="text-sm text-bakery-brown/70 max-w-lg mx-auto leading-relaxed">
          A physical-style printed record of Waipuna’s traditional NZ bakery favourites. Baked from scratch in our Mt Wellington ovens every single morning.
        </p>
        
        <div className="menu-divider w-32 mx-auto mt-4" />
      </div>

      {/* Main Printed Menu Board container */}
      <div className="bg-[#FAF6F0] border-2 border-bakery-brown/20 p-6 sm:p-12 rounded-3xl shadow-xl relative overflow-hidden">
        
        {/* Authentic vintage layout markings */}
        <div className="absolute top-4 left-4 font-mono text-[8px] text-bakery-brown/40 select-none uppercase tracking-widest">
          No. 262 Penrose Road
        </div>
        <div className="absolute top-4 right-4 font-mono text-[8px] text-bakery-brown/40 select-none uppercase tracking-widest">
          Auckland, New Zealand
        </div>
        
        {/* Decorative corner brackets */}
        <div className="absolute top-6 left-6 w-4 h-4 border-t-2 border-l-2 border-bakery-brown/20" />
        <div className="absolute top-6 right-6 w-4 h-4 border-t-2 border-r-2 border-bakery-brown/20" />
        <div className="absolute bottom-6 left-6 w-4 h-4 border-b-2 border-l-2 border-bakery-brown/20" />
        <div className="absolute bottom-6 right-6 w-4 h-4 border-b-2 border-r-2 border-bakery-brown/20" />

        {/* Outer dotted border inside card */}
        <div className="border border-dashed border-bakery-brown/15 p-4 sm:p-6 rounded-2xl space-y-12">
          
          {/* Header stamp inside the menu card */}
          <div className="text-center space-y-2">
            <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-bakery-brown">
              Waipuna Traditional Bakery
            </h2>
            <p className="font-mono text-[9px] uppercase tracking-widest text-bakery-red font-bold">
              ★ Hand-pulled • Hand-kneaded • Oven-baked ★
            </p>
            <div className="w-16 h-px bg-bakery-brown/10 mx-auto" />
          </div>

          {/* Menu Sections Grid */}
          <div className="space-y-12">
            {MENU_DATA.map((section, idx) => (
              <motion.div 
                key={idx} 
                className="space-y-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={containerVariants}
              >
                
                {/* Section title & decorative ornaments */}
                <div className="flex items-center space-x-4">
                  <span className="text-bakery-gold text-sm select-none">❧</span>
                  <h3 className="font-serif text-lg sm:text-xl font-extrabold text-bakery-brown tracking-tight">
                    {section.title}
                  </h3>
                  <div className="h-px bg-bakery-brown/10 flex-grow" />
                  <span className="font-serif text-[10px] italic text-bakery-brown/60">
                    {section.title.split(" ")[0]}
                  </span>
                </div>
                
                <p className="text-[11px] font-mono text-bakery-brown/60 italic tracking-wide -mt-4">
                  {section.subtitle}
                </p>

                {/* Section Items */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 mt-4">
                  {section.items.map((item, itemIdx) => (
                    <motion.div 
                      key={itemIdx} 
                      className="space-y-1.5 group"
                      variants={itemVariants}
                    >
                      
                      {/* Name and badge */}
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-serif text-base font-extrabold text-bakery-brown group-hover:text-bakery-gold transition-colors">
                          {item.name}
                        </h4>
                        
                        {/* Elegant handwritten feel tag */}
                        {item.tag && (
                          <span className="font-mono text-[8px] font-bold text-bakery-red uppercase tracking-widest bg-bakery-red/5 px-2 py-0.5 rounded border border-bakery-red/10 ml-2 shrink-0">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      {/* Item description */}
                      <p className="text-xs text-bakery-brown/80 font-sans leading-relaxed">
                        {item.description}
                      </p>

                      {/* Custom visual badge if present */}
                      {item.badge && (
                        <div className="inline-flex items-center space-x-1 text-[9px] font-bold uppercase tracking-wider text-bakery-gold bg-bakery-brown px-2 py-0.5 rounded font-mono">
                          <span>{item.badge}</span>
                        </div>
                      )}

                    </motion.div>
                  ))}
                </div>

              </motion.div>
            ))}
          </div>

          {/* Dotted menu divider */}
          <div className="menu-divider my-8" />

          {/* 5. Daily Bakery Selection as required in instructions */}
          <div className="bg-bakery-cream p-6 rounded-xl border border-dashed border-bakery-brown/15 text-center space-y-4">
            <div className="inline-flex items-center justify-center space-x-2 text-bakery-gold">
              <Sparkles className="w-4 h-4 fill-bakery-gold" />
              <h3 className="font-serif text-lg font-bold text-bakery-brown">Daily Bakery Selection</h3>
              <Sparkles className="w-4 h-4 fill-bakery-gold" />
            </div>
            
            <p className="text-xs text-bakery-brown/80 max-w-lg mx-auto font-sans leading-relaxed">
              Every day our bakers prepare small, custom batches of classic pastries, meat savouries, filled rolls, and seasonal sweet donuts depending on fresh local ingredients. 
              <span className="block mt-2 font-semibold text-bakery-red">
                Ask us in-store about today's hand-drawn selections on our slate blackboard!
              </span>
            </p>
            
            <div className="text-[10px] font-mono text-bakery-brown/40 uppercase tracking-widest">
              Available till sold out daily
            </div>
          </div>

          {/* Sizing notes */}
          <div className="pt-6 border-t border-bakery-brown/10 text-center space-y-1">
            <p className="text-[10px] font-mono text-bakery-brown/50 uppercase tracking-widest">
              We bake in small batches. Please call us on 09 570 4107 to reserve your favourites!
            </p>
            <p className="text-[9px] font-serif italic text-bakery-brown/40">
              Made in Mount Wellington with 100% NZ dairy, local flour, and premium meats.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
