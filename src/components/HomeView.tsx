import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Coffee, ShieldCheck, Heart, MapPin, Phone, Star, Clock } from "lucide-react";
import { IMAGES, BAKERY_INFO, REVIEWS_DATA } from "../data";

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
  const shouldReduceMotion = useReducedMotion();
  
  // Handpicked customer favorites for the homepage focus blocks
  const homeFavorites = [
    {
      name: "Steak & Cheese Pie",
      description: "Tender chunks of slow-cooked beef with a perfect molten cheese blend, baked inside flaky puff pastry. Our legendary local classic.",
      image: IMAGES.steakCheese,
      tag: "Famous",
      priceHighlight: "Baked Fresh Every Hour"
    },
    {
      name: "Fresh Cream Doughnut",
      description: "Pillowy, golden yeast doughnut split down the middle and packed with real whipped cream and sweet strawberry jam. Classic NZ indulgence.",
      image: IMAGES.creamDonuts,
      tag: "Best Seller",
      priceHighlight: "Dusted with Hand Sugar"
    }
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-bakery-beige/30 pt-10 pb-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-bakery-brown/5">
        {/* Absolute Background Elements */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[140%] h-[120%] bg-radial from-bakery-gold/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              {/* Handwritten style badge */}
              <div className="inline-flex items-center space-x-2 bg-bakery-gold/15 text-bakery-brown px-3 py-1.5 rounded-full border border-bakery-gold/30">
                <span className="font-mono text-xs uppercase tracking-widest font-semibold">
                  Est. Auckland, NZ
                </span>
                <span className="text-bakery-gold">★</span>
                <span className="font-serif text-xs italic">
                  Made by Hand, Daily
                </span>
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-bakery-brown tracking-tight leading-[1.08] lg:max-w-xl">
                Freshly baked favourites for <span className="text-bakery-red relative inline-block">Mount Wellington<span className="absolute left-0 bottom-1 w-full h-1 bg-bakery-gold/40 rounded-full" /></span>.
              </h1>
              
              <p className="font-sans text-base sm:text-lg text-bakery-brown/80 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Step into Waipuna Bakery for hot, flaky steak and cheese pies, freshly baked tank loaves, golden sweet cream doughnuts, and perfectly extracted barista mochas.
              </p>
              
              {/* Primary Action Button Only as per instructions */}
              <div className="pt-2 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
                <button
                  onClick={() => {
                    setActiveTab("visit");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto px-8 py-4 bg-bakery-brown hover:bg-bakery-brown/95 text-bakery-cream font-bold text-sm uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group"
                  id="hero-cta-btn"
                >
                  <span>Visit Waipuna Bakery</span>
                  <ArrowRight className="w-4 h-4 text-bakery-gold group-hover:translate-x-1 transition-transform" />
                </button>
                
                <span className="font-mono text-xs text-bakery-brown/60 flex items-center">
                  <Clock className="w-3.5 h-3.5 text-bakery-gold mr-1.5" />
                  Baking from 7:00 AM Mon – Sat
                </span>
              </div>
              
              {/* Vintage Hand Stamp Overlaid style as requested */}
              <div className="pt-4 flex justify-center lg:justify-start">
                <div className="vintage-stamp px-4 py-1.5 rounded text-xs select-none">
                  ★ WAIPUNA BAKERY STAMP OF FRESHNESS ★
                </div>
              </div>
            </div>

            {/* Hero Right Media */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                
                {/* Decorative border frame */}
                <div className="absolute inset-0 border-2 border-dashed border-bakery-brown/10 rounded-3xl translate-x-3 translate-y-3 pointer-events-none" />
                
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-bakery-cream bg-bakery-beige aspect-[4/3] group">
                  <img
                    src={IMAGES.hero}
                    alt="Waipuna Bakery hot pies and artisan loaves fresh from the oven"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Elegant bottom caption ribbon */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-bakery-brown/90 via-bakery-brown/60 to-transparent p-6 text-bakery-cream flex items-end justify-between">
                    <div>
                      <span className="font-mono text-[10px] text-bakery-gold uppercase tracking-widest">
                        Freshly Baked
                      </span>
                      <h3 className="font-serif text-lg font-bold tracking-tight">
                        Today's Hot Savoury & Sweet Batch
                      </h3>
                    </div>
                    <span className="font-serif text-xs italic bg-bakery-red px-2.5 py-1 rounded">
                      Crusty & Flaky
                    </span>
                  </div>
                </div>

                {/* Micro floating sticker badge */}
                <div className="absolute -top-5 -right-5 sm:-top-8 sm:-right-8 bg-bakery-gold text-bakery-brown p-4 rounded-full shadow-lg border-2 border-bakery-cream transform rotate-12 flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 select-none pointer-events-none">
                  <span className="font-mono text-[9px] uppercase tracking-wider leading-none">Auckland</span>
                  <span className="font-serif text-xs sm:text-sm font-extrabold leading-tight text-center">BEST</span>
                  <span className="font-serif text-xs sm:text-sm font-extrabold leading-tight text-center">PIES</span>
                  <span className="font-mono text-[8px] uppercase tracking-tight text-bakery-brown/70">★ ★ ★</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. CUSTOMER FAVOURITES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-bakery-red font-bold">
            ❧ local legends
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-bakery-brown tracking-tight">
            Our Customers' Daily Go-To Favourites
          </h2>
          <div className="menu-divider w-24 mx-auto my-4" />
          <p className="text-sm text-bakery-brown/70 leading-relaxed">
            These are the staples that Mount Wellington locals rely on every single morning. Tried, tested, and crafted with genuine local ingredients.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {homeFavorites.map((fav, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { 
                  opacity: 0, 
                  x: shouldReduceMotion ? 0 : (index === 0 ? -25 : 25),
                  y: shouldReduceMotion ? 0 : 15
                },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  y: 0,
                  transition: {
                    duration: 1.4,
                    ease: [0.22, 1, 0.36, 1]
                  }
                }
              }}
              className="bg-bakery-cream border border-bakery-brown/10 rounded-2xl overflow-hidden hover:shadow-xl hover:border-bakery-gold/40 transition-all duration-300 flex flex-col sm:flex-row group"
            >
              {/* Product Thumbnail */}
              <div className="sm:w-1/2 aspect-square relative overflow-hidden bg-bakery-beige">
                <img
                  src={fav.image}
                  alt={fav.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-bakery-brown text-bakery-cream text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full">
                  {fav.tag}
                </span>
              </div>
              
              {/* Product Info */}
              <div className="p-6 sm:w-1/2 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-extrabold text-bakery-brown group-hover:text-bakery-gold transition-colors">
                    {fav.name}
                  </h3>
                  <p className="text-xs text-bakery-brown/80 leading-relaxed font-sans">
                    {fav.description}
                  </p>
                </div>
                
                <div className="pt-2 border-t border-bakery-brown/5 flex justify-between items-center text-xs font-mono">
                  <span className="text-bakery-red font-bold">{fav.priceHighlight}</span>
                  <span className="text-bakery-brown/50">Handmade Daily</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlight Banner of the famous Chicken Filled Roll */}
        <motion.div 
          className="mt-12 bg-bakery-beige/20 border border-bakery-brown/5 rounded-3xl p-6 sm:p-8 lg:p-10"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-md aspect-square bg-bakery-beige">
              <img
                src={IMAGES.filledRollCoffee}
                alt="Waipuna Chicken filled roll and frothy hot mocha coffee"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-4 right-4 bg-bakery-red text-bakery-cream text-[9px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded">
                Famous Pairings
              </span>
            </div>
            
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-bakery-gold font-bold bg-bakery-brown text-bakery-cream px-2 py-1 rounded select-none">
                ★ COFFEE & ROLL PAIRING
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-bakery-brown leading-tight">
                The Iconic Mid-Morning Pitstop: Chicken filled roll & Hot Mocha
              </h3>
              <p className="text-sm text-bakery-brown/80 leading-relaxed">
                "My go-to is the chicken filled roll with mocha. The mocha is so good as well as the food." — Our freshly baked long baguettes stuffed with roasted tender chicken, coupled with our specialty velvety espresso chocolate mocha, makes the ultimate fuel for any hard-working kiwi.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => {
                    setActiveTab("menu");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-5 py-2.5 bg-bakery-brown text-bakery-cream hover:bg-bakery-brown/95 font-semibold text-xs uppercase tracking-widest rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-3.5 h-3.5 text-bakery-gold" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. FRESH FROM THE BAKERY: BREAD FOCUS */}
      <section className="bg-bakery-brown text-bakery-cream py-16 px-4 sm:px-6 lg:px-8 border-y border-bakery-gold/20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#FCF9F5_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.015] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info */}
            <motion.div 
              className="lg:col-span-5 space-y-6"
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25, y: shouldReduceMotion ? 0 : 10 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-mono text-xs uppercase tracking-widest text-bakery-gold font-bold">
                ❧ From Flour to Fire
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-bakery-cream tracking-tight">
                Freshly Baked Bread: Tank Loaves & French Sticks
              </h2>
              <div className="w-20 h-0.5 bg-bakery-gold/40" />
              <p className="text-sm text-bakery-cream/80 leading-relaxed">
                We believe bread shouldn't travel. That’s why our classic NZ **Tank Loaves** and crusty **French Sticks** are kneaded and baked directly on-premises in Mount Wellington. Soft, airy, and thick-sliced - exactly how bread should be.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="flex items-start">
                  <span className="text-bakery-gold mr-3 text-lg font-serif">I.</span>
                  <div>
                    <h4 className="font-serif text-base font-bold text-bakery-cream">The Crusty French Stick</h4>
                    <p className="text-xs text-bakery-cream/60">An airy center wrapped in an ultra-crispy, golden external crunch.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-bakery-gold mr-3 text-lg font-serif">II.</span>
                  <div>
                    <h4 className="font-serif text-base font-bold text-bakery-cream">Classic Tank Loaf</h4>
                    <p className="text-xs text-bakery-cream/60">Fluffy high-rise square loaves, perfectly sized for thick morning sandwiches and toast.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Media */}
            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 25, y: shouldReduceMotion ? 0 : 10 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-bakery-cream/10 bg-bakery-charcoal aspect-[16/9]">
                <img
                  src={IMAGES.freshBread}
                  alt="Golden warm French sticks and bread loaves inside the Waipuna Bakery"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating handwritten styled tag overlay */}
                <div className="absolute top-4 right-4 bg-bakery-gold text-bakery-brown px-3 py-1.5 rounded font-serif text-xs font-semibold shadow-md transform rotate-2">
                  🥖 Fresh Bread Baked Daily!
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. COFFEE CORNER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Graphic Grid */}
          <motion.div 
            className="lg:col-span-6 order-last lg:order-first"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25, y: shouldReduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-bakery-beige/30 p-8 rounded-3xl border border-bakery-brown/5 space-y-6 relative">
              <div className="absolute top-4 right-4 font-serif text-8xl font-black text-bakery-brown/[0.03] select-none">
                ☕
              </div>
              
              <span className="font-mono text-xs uppercase tracking-widest text-bakery-red font-bold">
                ★ Hot & Fresh
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-bakery-brown">
                Hot Barista Coffee & Premium Mocha
              </h3>
              
              <p className="text-sm text-bakery-brown/80 leading-relaxed">
                Our espresso machine is powered up from 7:00 AM sharp to serve premium blends with velvety-smooth milk extractions. Regulars love our rich, comforting **Mocha** — perfect for chilly Mount Wellington mornings.
              </p>
              
              <div className="border-t border-dashed border-bakery-brown/10 pt-4 space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center text-bakery-brown/75">
                  <span>Espresso / Flat White / Latte</span>
                  <span className="font-bold text-bakery-gold">★ Warm, Rich & Balanced</span>
                </div>
                <div className="flex justify-between items-center text-bakery-brown/75">
                  <span>Waipuna Signature Mocha</span>
                  <span className="font-bold text-bakery-red">★ Customer Favourite</span>
                </div>
              </div>
              
              <div className="bg-bakery-cream p-4 rounded-xl border border-bakery-brown/5 text-xs text-bakery-brown/70 flex items-center gap-3">
                <span className="text-xl">❝</span>
                <p className="italic font-serif">
                  "I love the food here and coffee. The mocha is so good as well as the food."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Information */}
          <motion.div 
            className="lg:col-span-6 space-y-6"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 25, y: shouldReduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-bakery-gold font-bold">
              ❧ The Morning Ritual
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-bakery-brown">
              Fuel Your Day with Proper Local Coffee
            </h2>
            <p className="text-sm text-bakery-brown/70 leading-relaxed">
              No fancy names, no over-complicated orders. Just rich, robust local coffee served at the perfect temperature. Whether you grab a hot Flat White or our crowd-pleasing warm chocolate Mocha, it's the perfect companion to your hot steak and cheese pie.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-bakery-cream p-4 rounded-xl border border-bakery-brown/10 text-center space-y-1">
                <span className="font-serif text-2xl font-black text-bakery-gold">7:00</span>
                <p className="font-mono text-[10px] uppercase tracking-wider text-bakery-brown/60">AM Start Time</p>
              </div>
              <div className="bg-bakery-cream p-4 rounded-xl border border-bakery-brown/10 text-center space-y-1">
                <span className="font-serif text-2xl font-black text-bakery-red">100%</span>
                <p className="font-mono text-[10px] uppercase tracking-wider text-bakery-brown/60">Barista Quality</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 5. GUEST FEEDBACK / CUSTOMER STORIES PREVIEW */}
      <section className="bg-bakery-beige/30 py-16 px-4 sm:px-6 lg:px-8 border-y border-bakery-brown/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-bakery-red font-bold">
              ★ HEARD IN MOUNT WELLINGTON
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-bakery-brown">
              What Mount Wellington Says About Us
            </h2>
            <div className="menu-divider w-16 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {REVIEWS_DATA.slice(0, 2).map((review, i) => (
              <div
                key={i}
                className="bg-bakery-cream p-8 rounded-2xl border border-bakery-brown/10 shadow-sm relative group flex flex-col justify-between"
              >
                {/* Vintage Note style background pin */}
                <div className="absolute -top-3 left-8 w-6 h-6 bg-bakery-gold/25 border border-bakery-gold/40 rounded-full flex items-center justify-center shadow-inner pointer-events-none">
                  <div className="w-1.5 h-1.5 bg-bakery-brown rounded-full" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-1">
                    {Array(review.rating).fill(0).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-bakery-gold text-bakery-gold" />
                    ))}
                  </div>
                  
                  <p className="font-serif text-sm sm:text-base text-bakery-brown font-medium italic leading-relaxed">
                    "{review.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-bakery-brown/5 flex justify-between items-center text-xs font-mono">
                  <div>
                    <span className="font-extrabold text-bakery-brown">{review.author}</span>
                    <span className="text-bakery-brown/50 block text-[10px]">{review.source}</span>
                  </div>
                  <span className="text-bakery-red font-bold bg-bakery-red/10 px-2 py-0.5 rounded text-[10px]">
                    Verified Note
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <button
              onClick={() => {
                setActiveTab("reviews");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-xs uppercase font-mono tracking-widest text-bakery-brown font-bold hover:text-bakery-gold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Read more Handwritten Notes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. VISIT BENTO & DETAILS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="visit-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Info Block */}
          <div className="lg:col-span-5 bg-bakery-brown text-bakery-cream p-8 sm:p-10 rounded-3xl border border-bakery-gold/20 flex flex-col justify-between space-y-8 shadow-xl">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-bakery-gold font-bold">
                ❧ Find Us Fresh
              </span>
              <h2 className="font-serif text-3xl font-extrabold tracking-tight">
                Come Say Hello
              </h2>
              <p className="text-sm text-bakery-cream/70 leading-relaxed">
                We are conveniently located at **262 Penrose Road**, serving hot pies and coffee right here in Mount Wellington, Auckland. Plenty of quick parking right outside for your morning takeaway run.
              </p>
            </div>
            
            <div className="space-y-4 text-sm font-sans border-t border-bakery-cream/10 pt-6">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-bakery-gold mr-3 shrink-0" />
                <div>
                  <h4 className="font-bold text-bakery-gold">Bakery Address</h4>
                  <p className="text-xs text-bakery-cream/80">{BAKERY_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-5 h-5 text-bakery-gold mr-3 shrink-0" />
                <div>
                  <h4 className="font-bold text-bakery-gold">Phone Orders</h4>
                  <p className="text-xs text-bakery-cream/80">{BAKERY_INFO.phone} (Call ahead for hot pies!)</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setActiveTab("visit");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="w-full py-3.5 bg-bakery-gold text-bakery-brown font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-bakery-gold/90 transition-all cursor-pointer text-center"
            >
              Get Directions & Hours
            </button>
          </div>

          {/* Opening Hours Card Block */}
          <div className="lg:col-span-7 bg-bakery-cream border border-bakery-brown/10 p-8 sm:p-10 rounded-3xl space-y-6 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs uppercase tracking-widest text-bakery-red font-bold">
                  ★ THE SCHEDULE
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-bakery-gold/25 text-bakery-brown rounded border border-bakery-gold/20">
                  Open 6 Days
                </span>
              </div>
              <h3 className="font-serif text-2xl font-extrabold text-bakery-brown">
                Baking Hours & Freshness
              </h3>
              <p className="text-xs text-bakery-brown/70 leading-relaxed font-sans">
                Our ovens pre-heat early. Bread is packed by 7:00 AM, pies are hot and loaded in the warmer by 7:30 AM. Call us ahead to reserve bread or chicken filled rolls.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
              <div className="bg-bakery-beige/30 p-4 rounded-xl border border-bakery-brown/5">
                <span className="font-semibold text-xs font-mono text-bakery-brown/50 block">WEEKDAYS</span>
                <span className="font-serif text-lg font-bold text-bakery-brown">Mon – Fri</span>
                <span className="block text-xs font-mono text-bakery-red font-bold mt-1">7:00 AM – 4:30 PM</span>
              </div>
              <div className="bg-bakery-beige/30 p-4 rounded-xl border border-bakery-brown/5">
                <span className="font-semibold text-xs font-mono text-bakery-brown/50 block">SATURDAY</span>
                <span className="font-serif text-lg font-bold text-bakery-brown">Saturday Only</span>
                <span className="block text-xs font-mono text-bakery-red font-bold mt-1">7:00 AM – 3:00 PM</span>
              </div>
            </div>

            <div className="border-t border-dashed border-bakery-brown/15 pt-4 text-xs font-sans text-bakery-brown/60 text-center">
              Closed Sundays so our bakers can rest. Thank you for your support!
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
