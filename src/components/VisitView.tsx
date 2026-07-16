import { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, Navigation, CheckCircle2, AlertCircle } from "lucide-react";
import { BAKERY_INFO } from "../data";

export default function VisitView() {
  const [liveStatus, setLiveStatus] = useState({ isOpen: false, text: "" });

  useEffect(() => {
    // Basic calculator for current local open/closed status
    const d = new Date();
    const day = d.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
    const hour = d.getHours();
    const mins = d.getMinutes();
    const decimalTime = hour + mins / 60;

    let open = false;
    let text = "";

    if (day === 0) {
      open = false;
      text = "Closed Today (Sunday)";
    } else if (day === 6) {
      // Sat: 7:00 AM – 3:00 PM (15.0 decimal)
      if (decimalTime >= 7.0 && decimalTime < 15.0) {
        open = true;
        text = "Open Now (closes Saturday at 3:00 PM)";
      } else {
        open = false;
        text = "Closed (Opens Monday at 7:00 AM)";
      }
    } else {
      // Mon-Fri: 7:00 AM – 4:30 PM (16.5 decimal)
      if (decimalTime >= 7.0 && decimalTime < 16.5) {
        open = true;
        text = "Open Now (closes at 4:30 PM)";
      } else {
        open = false;
        const nextDayStr = day === 5 ? "Saturday" : "tomorrow";
        const nextTimeStr = day === 5 ? "7:00 AM" : "7:00 AM";
        text = `Closed now (opens ${nextDayStr} at ${nextTimeStr})`;
      }
    }

    setLiveStatus({ isOpen: open, text: text });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16" id="visit-directions-section">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-bakery-red font-bold">
          ❧ FIND THE FRESHNESS
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-black text-bakery-brown tracking-tight">
          Visit Waipuna Bakery
        </h1>
        <p className="text-sm text-bakery-brown/70 leading-relaxed max-w-lg mx-auto">
          We are located right in the heart of Mount Wellington, Auckland. Stop by for takeaway hot pies, morning coffee, or fresh bread.
        </p>
        <div className="menu-divider w-24 mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left column: Contact Details Cards & Live Hours */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Live Status Indicator Box */}
          <div className={`p-6 rounded-2xl border flex items-center space-x-4 shadow-sm ${
            liveStatus.isOpen 
              ? "bg-emerald-50 text-emerald-800 border-emerald-200/50" 
              : "bg-amber-50 text-amber-800 border-amber-200/50"
          }`}>
            <div className={`p-2 rounded-full ${liveStatus.isOpen ? "bg-emerald-100" : "bg-amber-100"}`}>
              {liveStatus.isOpen ? <CheckCircle2 className="w-6 h-6 text-emerald-600" /> : <AlertCircle className="w-6 h-6 text-amber-600" />}
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider font-extrabold block leading-none mb-1">
                Live Bakery Status
              </span>
              <p className="font-serif text-sm font-bold leading-tight">
                {liveStatus.text || "Open now - closes at 4:30 PM"}
              </p>
            </div>
          </div>

          {/* Quick contact list card */}
          <div className="bg-bakery-cream border border-bakery-brown/10 p-8 rounded-3xl space-y-6 shadow-sm">
            <h3 className="font-serif text-xl font-extrabold text-bakery-brown">
              Store Details
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-bakery-gold mr-4 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-bakery-brown">Address</h4>
                  <p className="text-xs text-bakery-brown/70 leading-relaxed mt-1">
                    {BAKERY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start font-sans">
                <Phone className="w-5 h-5 text-bakery-gold mr-4 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-bakery-brown">Phone Line</h4>
                  <p className="text-xs text-bakery-brown/70 mt-1">
                    {BAKERY_INFO.phone}
                  </p>
                  <p className="text-[10px] font-mono text-bakery-red/70 mt-0.5">
                    ★ Give us a ring to pre-order hot pies!
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-5 h-5 text-bakery-gold mr-4 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-bakery-brown">Email Queries</h4>
                  <p className="text-xs text-bakery-brown/70 mt-1">
                    {BAKERY_INFO.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Directions Action CTA button - Primary Action */}
            <a
              href={BAKERY_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-bakery-brown text-bakery-cream hover:bg-bakery-brown/95 font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 cursor-pointer mt-4"
              id="visit-directions-cta"
            >
              <Navigation className="w-4 h-4 text-bakery-gold fill-bakery-gold" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Sched card */}
          <div className="bg-bakery-beige/30 border border-bakery-brown/5 p-8 rounded-3xl space-y-4">
            <h4 className="font-serif text-base font-bold text-bakery-brown flex items-center">
              <Clock className="w-4 h-4 mr-2 text-bakery-red" />
              Baking Schedule
            </h4>
            <div className="space-y-2 text-xs font-mono">
              {BAKERY_INFO.hours.map((h, i) => (
                <div key={i} className="flex justify-between items-center text-bakery-brown/80 border-b border-bakery-brown/[0.05] pb-1.5 last:border-0 last:pb-0">
                  <span className={`${h.day === "Sunday" ? "text-bakery-brown/40" : "font-semibold"}`}>{h.day}</span>
                  <span className={`${h.day === "Sunday" ? "text-bakery-red font-bold" : "text-bakery-gold font-bold"}`}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right column: Embedded Styled Google Maps Iframe */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="bg-[#FAF6F0] border border-bakery-brown/10 p-4 rounded-3xl shadow-md h-full min-h-[400px] flex flex-col justify-between">
            
            {/* Embedded Iframe */}
            <div className="relative rounded-2xl overflow-hidden shadow-inner border border-bakery-brown/5 flex-grow aspect-square lg:aspect-auto">
              <iframe
                title="Waipuna Bakery Map Location"
                src={BAKERY_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[15%] contrast-[105%] brightness-[98%]"
              />
            </div>

            {/* Quick map instructions footer details */}
            <div className="pt-4 px-2 text-center sm:text-left space-y-1">
              <p className="font-serif text-sm font-bold text-bakery-brown">
                📍 Convenient Mount Wellington Access
              </p>
              <p className="text-xs text-bakery-brown/70 font-sans leading-normal">
                Find us at 262 Penrose Road. We have off-street street-front parking bays right outside our door, making morning takeaway coffee and hot pie pickups effortless and fast.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
