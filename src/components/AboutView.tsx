import { Flame, Shield, MapPin, Heart, Clock } from "lucide-react";

export default function AboutView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      
      {/* 1. Header Hero */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-bakery-red font-bold">
          ❧ OUR MISSION & HERITAGE
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-black text-bakery-brown tracking-tight">
          Mount Wellington's Neighbourhood Oven
        </h1>
        <p className="text-sm text-bakery-brown/70 leading-relaxed max-w-lg mx-auto">
          We believe in honest, fresh, handcrafted food that brings people together. No shortcuts. No mass production. Just simple Auckland quality.
        </p>
        <div className="menu-divider w-24 mx-auto mt-4" />
      </div>

      {/* 2. Core Story Narrative blocks */}
      <div className="space-y-12">
        
        {/* Paragraph Block 1: Auckland Identity & Community */}
        <div className="bg-bakery-cream border border-bakery-brown/10 p-8 sm:p-10 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="md:col-span-8 space-y-4">
            <span className="font-mono text-[10px] text-bakery-red uppercase tracking-widest font-bold">
              ★ Auckland Identity
            </span>
            <h2 className="font-serif text-2xl font-extrabold text-bakery-brown tracking-tight">
              Crafted For Mt Wellington Locals
            </h2>
            <p className="text-sm text-bakery-brown/80 leading-relaxed font-sans">
              Located on Penrose Road, Waipuna Bakery is proud to be a staple in the Auckland neighbourhood food community. From tradies picking up a hot, hearty meat pie at sunrise to office workers grabbing their morning coffee, and families choosing a Saturday sweet treat, we are a hub of everyday Auckland life.
            </p>
            <p className="text-sm text-bakery-brown/80 leading-relaxed font-sans">
              Our counters reflect the simple Kiwi joy of a proper hot bakery takeaway. We source our ingredients locally, support Mt Wellington groups, and ensure every customer leaves with a smile and a warm paper bag.
            </p>
          </div>
          
          <div className="md:col-span-4 bg-bakery-beige/30 p-6 rounded-2xl border border-bakery-brown/5 flex flex-col justify-center items-center text-center space-y-2">
            <MapPin className="w-8 h-8 text-bakery-gold" />
            <h4 className="font-serif text-base font-bold text-bakery-brown">Penrose Road</h4>
            <p className="font-mono text-[10px] text-bakery-brown/50">Mount Wellington</p>
            <div className="w-8 h-px bg-bakery-brown/10 my-1" />
            <span className="text-[10px] font-sans text-bakery-red font-bold uppercase tracking-wider">Auckland, NZ</span>
          </div>
        </div>

        {/* Paragraph Block 2: The Baking Tradition */}
        <div className="bg-bakery-beige/10 border border-bakery-brown/5 p-8 sm:p-10 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-sm">
          
          <div className="md:col-span-4 order-last md:order-first bg-bakery-brown text-bakery-cream p-6 rounded-2xl flex flex-col justify-center items-center text-center space-y-2">
            <Flame className="w-8 h-8 text-bakery-gold animate-pulse" />
            <h4 className="font-serif text-base font-bold text-bakery-cream">The 4:30 AM Shift</h4>
            <p className="font-mono text-[10px] text-bakery-gold/80">Oven Preheating</p>
            <div className="w-8 h-px bg-bakery-cream/15 my-1" />
            <span className="text-[10px] font-sans text-bakery-gold font-bold uppercase tracking-wider">Scratch Baking</span>
          </div>

          <div className="md:col-span-8 space-y-4">
            <span className="font-mono text-[10px] text-bakery-gold uppercase tracking-widest font-bold bg-bakery-brown text-bakery-cream px-2 py-0.5 rounded select-none">
              ★ The Baking Tradition
            </span>
            <h2 className="font-serif text-2xl font-extrabold text-bakery-brown tracking-tight">
              An Honest Morning Ritual
            </h2>
            <p className="text-sm text-bakery-brown/80 leading-relaxed font-sans">
              Our baking starts in the deep quiet of the early morning. Long before Mt Wellington wakes up, our ovens are pre-heating and our bakers are at work. Dough is hand-kneaded, traditional New Zealand gravies are slow-simmered, and flaky pastry layers are rolled to perfection.
            </p>
            <p className="text-sm text-bakery-brown/80 leading-relaxed font-sans">
              We make our food the hard way because we believe there is no substitute for fresh, morning-baked bread or hot, freshly poured cream donuts. There are no preservatives, no shortcuts, just honest craftsmanship in every bite.
            </p>
          </div>

        </div>

        {/* Paragraph Block 3: Simple Quality Food */}
        <div className="bg-bakery-cream border border-bakery-brown/10 p-8 sm:p-10 rounded-3xl space-y-6 shadow-sm">
          <div className="space-y-2">
            <span className="font-mono text-[10px] text-bakery-red uppercase tracking-widest font-bold">
              ★ OUR PHILOSOPHY
            </span>
            <h2 className="font-serif text-2xl font-extrabold text-bakery-brown tracking-tight">
              Simple Quality, Honest Comfort
            </h2>
          </div>
          
          <p className="text-sm text-bakery-brown/80 leading-relaxed font-sans">
            At Waipuna Bakery, we do not aim to overcomplicate. A perfect New Zealand meat pie should have light, flaky layers that crackle on the first bite, followed by slow-cooked tender meat and a rich, perfectly-spiced gravy. A cream doughnut should have sweet, light cream spilling out of its dusted golden-fried center. 
          </p>
          
          <p className="text-sm text-bakery-brown/80 leading-relaxed font-sans">
            By keeping our ingredients high-quality and our preparation traditional, we ensure that every morning mocha, chicken baguette, or freshly-baked tank loaf serves as a moment of pure comfort in your busy day. Thank you for making us a part of your daily Auckland routine.
          </p>

          {/* Dotted menu divider */}
          <div className="menu-divider my-4" />

          <div className="flex flex-wrap gap-6 justify-center sm:justify-start pt-2">
            <div className="flex items-center space-x-2 text-xs font-mono text-bakery-brown/70">
              <Heart className="w-4 h-4 text-bakery-red fill-bakery-red" />
              <span>Community First</span>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono text-bakery-brown/70">
              <Clock className="w-4 h-4 text-bakery-gold" />
              <span>Baked Fresh Daily</span>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono text-bakery-brown/70">
              <Flame className="w-4 h-4 text-bakery-gold" />
              <span>Mt Wellington Proud</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
