import { MapPin, Phone, Clock, Mail, Heart } from "lucide-react";
import { BAKERY_INFO } from "../data";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-bakery-brown text-bakery-cream pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t-4 border-bakery-gold relative overflow-hidden">
      {/* Subtle background stamps or flourishes */}
      <div className="absolute top-10 right-10 w-64 h-64 border-8 border-bakery-cream/[0.02] rounded-full pointer-events-none select-none" />
      <div className="absolute -bottom-10 -left-10 w-96 h-96 border-4 border-bakery-cream/[0.01] rounded-full pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-bakery-cream/10">
          
          {/* Column 1: Core Brand Identity */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-serif text-3xl font-extrabold tracking-tight text-bakery-cream">
                  Waipuna
                </span>
                <span className="text-xs bg-bakery-gold/20 text-bakery-gold px-2.5 py-0.5 rounded font-bold uppercase tracking-widest border border-bakery-gold/20">
                  Bakery
                </span>
              </div>
              <p className="mt-4 text-bakery-cream/70 text-sm max-w-sm font-sans leading-relaxed">
                Handcrafting Mt Wellington’s favourite hot savoury pies, cream-filled doughnuts, crusty breads, and morning coffee with pure ingredients and neighbourhood love.
              </p>
            </div>
            
            <div className="mt-6 space-y-2 text-xs font-mono text-bakery-cream/60">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-bakery-gold mr-3 shrink-0" />
                <span>262 Penrose Road, Mount Wellington, Auckland</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-bakery-gold mr-3 shrink-0" />
                <span>09 570 4107</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-serif text-lg font-bold text-bakery-gold mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              {[
                { id: "home", label: "Home Base" },
                { id: "menu", label: "Bakery Menu" },
                { id: "about", label: "Our Heritage & Craft" },
                { id: "reviews", label: "Guest Notes" },
                { id: "visit", label: "Find the Bakery" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActiveTab(link.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-bakery-cream/70 hover:text-bakery-gold transition-colors hover:translate-x-0.5 inline-flex items-center cursor-pointer"
                    id={`footer-link-${link.id}`}
                  >
                    <span className="mr-1 text-bakery-gold/40">❧</span> {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hours Card */}
          <div className="md:col-span-4 bg-bakery-charcoal/40 p-6 rounded-2xl border border-bakery-cream/5 shadow-inner">
            <h4 className="font-serif text-md font-bold text-bakery-gold mb-3 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Baking Schedule
            </h4>
            <div className="space-y-2 text-xs font-sans">
              {BAKERY_INFO.hours.map((h, i) => (
                <div key={i} className="flex justify-between items-center text-bakery-cream/80 pb-1 border-b border-bakery-cream/[0.05] last:border-0 last:pb-0">
                  <span className={`${h.day === "Sunday" ? "text-bakery-cream/40" : "font-semibold"}`}>{h.day}</span>
                  <span className={`${h.day === "Sunday" ? "text-bakery-red font-medium" : "text-bakery-gold"}`}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Oversized Footer Wordmark as requested in micro-details */}
        <div className="pt-8 select-none pointer-events-none text-center">
          <h2 className="font-serif text-[10vw] font-black leading-none tracking-tightest text-bakery-cream/[0.03] uppercase">
            Waipuna Bakery
          </h2>
        </div>

        {/* Footer Bottom copyright */}
        <div className="pt-4 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-bakery-cream/40 space-y-2 sm:space-y-0">
          <p>© {new Date().getFullYear()} Waipuna Bakery. All traditional rights reserved.</p>
          <p className="flex items-center">
            Baked with <Heart className="w-3 h-3 text-bakery-red mx-1 fill-bakery-red" /> in Auckland, New Zealand
          </p>
        </div>
      </div>
    </footer>
  );
}
