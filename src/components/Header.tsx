import { useState, useEffect } from "react";
import { Menu, X, Clock, MapPin, Phone } from "lucide-react";
import { BAKERY_INFO } from "../data";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDayStr, setCurrentDayStr] = useState("");

  useEffect(() => {
    // Determine current day for the open status
    const d = new Date();
    const dayIndex = d.getDay(); // 0 = Sun, 1 = Mon ...
    setCurrentDayStr(BAKERY_INFO.isTodayOpen(dayIndex));
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "menu", label: "Bakery Menu" },
    { id: "about", label: "Our Story" },
    { id: "reviews", label: "Guest Notes" },
    { id: "visit", label: "Visit Us" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-bakery-cream/95 backdrop-blur-md border-b border-bakery-brown/10 shadow-sm">
      {/* Decorative top ribbon */}
      <div className="w-full h-1 bg-gradient-to-r from-bakery-gold via-bakery-red to-bakery-brown" />

      {/* Mini top bar */}
      <div className="hidden md:block bg-bakery-brown text-bakery-cream text-[11px] py-1 px-6 tracking-wide font-mono">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-bakery-cream/80">
              <MapPin className="w-3.5 h-3.5 text-bakery-gold mr-1.5" />
              262 Penrose Road, Mount Wellington
            </span>
            <span className="flex items-center text-bakery-cream/80">
              <Phone className="w-3.5 h-3.5 text-bakery-gold mr-1.5" />
              09 570 4107
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <Clock className="w-3.5 h-3.5 text-bakery-gold" />
            <span className="font-semibold text-bakery-gold">{currentDayStr || "Open today: 7:00 AM – 4:30 PM"}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo Brandmark */}
          <button
            onClick={() => {
              setActiveTab("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex flex-col text-left group focus:outline-none cursor-pointer"
            id="brand-logo-btn"
          >
            <div className="flex items-center space-x-2">
              <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-bakery-brown leading-none group-hover:text-bakery-gold transition-colors">
                Waipuna
              </span>
              <span className="font-sans text-xs bg-bakery-red/10 text-bakery-red px-2 py-0.5 rounded font-bold uppercase tracking-widest leading-none border border-bakery-red/20 self-center">
                Bakery
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-bakery-brown/60 mt-1 pl-0.5">
              Mount Wellington, Auckland
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all cursor-pointer ${
                  activeTab === item.id
                    ? "bg-bakery-brown text-bakery-cream font-semibold shadow-sm"
                    : "text-bakery-brown/70 hover:text-bakery-brown hover:bg-bakery-beige/40"
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            
            <button
              onClick={() => {
                setActiveTab("visit");
                setTimeout(() => {
                  const el = document.getElementById("visit-directions-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="ml-4 px-5 py-2.5 bg-bakery-gold hover:bg-bakery-gold/90 text-bakery-brown font-semibold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm hover:shadow active:translate-y-px cursor-pointer"
              id="header-cta-directions"
            >
              Get Directions
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => {
                setActiveTab("visit");
                setIsOpen(false);
              }}
              className="px-3 py-1.5 bg-bakery-gold/20 text-bakery-brown font-semibold text-xs rounded border border-bakery-gold/40 cursor-pointer"
              id="mobile-directions-pill"
            >
              Visit
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-bakery-brown hover:bg-bakery-beige/40 focus:outline-none focus:ring-2 focus:ring-bakery-brown/20 cursor-pointer"
              aria-label="Toggle menu"
              id="hamburger-btn"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-bakery-cream border-t border-bakery-brown/10 px-4 py-4 space-y-2 shadow-lg animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-colors cursor-pointer ${
                activeTab === item.id
                  ? "bg-bakery-brown text-bakery-cream"
                  : "text-bakery-brown/80 hover:bg-bakery-beige/30"
              }`}
              id={`mobile-nav-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-bakery-brown/10 text-xs font-mono text-bakery-brown/60 space-y-2 px-4">
            <p className="flex items-center">
              <MapPin className="w-3.5 h-3.5 text-bakery-gold mr-2 shrink-0" />
              262 Penrose Road, Mt Wellington
            </p>
            <p className="flex items-center">
              <Clock className="w-3.5 h-3.5 text-bakery-gold mr-2 shrink-0" />
              Mon – Fri: 7:00 AM – 4:30 PM | Sat: 7:00 AM – 3:00 PM
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
