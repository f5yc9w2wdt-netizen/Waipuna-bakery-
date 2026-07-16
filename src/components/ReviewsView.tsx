import { motion } from "motion/react";
import { Star, MessageCircle, Heart, Award, Sparkles } from "lucide-react";
import { REVIEWS_DATA } from "../data";

export default function ReviewsView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-1.5 text-bakery-red bg-bakery-red/5 px-3 py-1 rounded-full border border-bakery-red/10">
          <Heart className="w-3.5 h-3.5 fill-bakery-red text-bakery-red" />
          <span className="font-mono text-[10px] uppercase tracking-widest font-bold">Auckland community</span>
        </div>
        
        <h1 className="font-serif text-4xl sm:text-5xl font-black text-bakery-brown tracking-tight">
          Handwritten Guest Notes
        </h1>
        <p className="text-sm text-bakery-brown/70 leading-relaxed max-w-lg mx-auto">
          These are real words left by Mt Wellington families, morning commuters, and food lovers who stop by 262 Penrose Road.
        </p>
        <div className="menu-divider w-24 mx-auto mt-4" />
      </div>

      {/* Styled Wooden Bulletin Board Grid representing physical cards */}
      <div className="bg-[#FAF6F0] p-6 sm:p-12 rounded-3xl border-2 border-bakery-brown/20 shadow-xl relative overflow-hidden">
        
        {/* Board Background Details */}
        <div className="absolute inset-0 bg-[radial-gradient(#3C2F2F_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.02] pointer-events-none" />
        
        {/* Bulletin Board header stamp */}
        <div className="text-center mb-10 pb-6 border-b border-dashed border-bakery-brown/10">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-bakery-brown/50">
            ★ COMMUNITY BULLETIN BOARD ★
          </span>
          <p className="font-serif text-xs italic text-bakery-brown/60 mt-1">
            Pinned with love from our Google Business & Yelp reviews
          </p>
        </div>

        {/* Hand-pinned review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {REVIEWS_DATA.map((review, idx) => {
            // Give cards unique slight rotation for organic handwritten notebook look
            const rotations = ["-rotate-1.5", "rotate-1", "rotate-0.5", "-rotate-1"];
            const cardRot = rotations[idx % rotations.length];
            
            return (
              <div
                key={idx}
                className={`bg-bakery-cream p-8 rounded-2xl border border-bakery-brown/15 shadow-md relative hover:shadow-lg transition-shadow duration-300 transform ${cardRot} flex flex-col justify-between space-y-6 bg-radial from-white to-[#FCF9F5]`}
              >
                {/* Decorative Pin details */}
                <div className="absolute -top-3 left-12 w-6 h-6 bg-bakery-red/20 rounded-full flex items-center justify-center shadow-inner">
                  <div className="w-2 h-2 bg-bakery-red rounded-full" />
                </div>
                
                <div className="space-y-4">
                  {/* Star Rating */}
                  <div className="flex items-center space-x-1">
                    {Array(review.rating).fill(0).map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-bakery-gold text-bakery-gold" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="font-serif text-sm sm:text-base text-bakery-brown font-semibold italic leading-relaxed pt-2">
                    "{review.quote}"
                  </p>
                </div>

                {/* Reviewer Meta info */}
                <div className="pt-4 border-t border-dashed border-bakery-brown/10 flex justify-between items-center text-xs font-mono">
                  <div>
                    <span className="font-extrabold text-bakery-brown block">{review.author}</span>
                    <span className="text-bakery-brown/50 text-[10px] block">{review.source}</span>
                  </div>
                  <span className="text-[10px] text-bakery-red bg-bakery-red/5 px-2 py-0.5 rounded border border-bakery-red/10 font-bold shrink-0">
                    {review.relativeTime}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Community Board Note footer */}
        <div className="mt-12 text-center border-t border-dashed border-bakery-brown/10 pt-6">
          <p className="text-xs text-bakery-brown/60 font-sans max-w-md mx-auto italic">
            "OMG. Had the steak and cheese pie and it is incredible..." Thank you to every Mt Wellington resident who takes the time to leave nice reviews on Google. It means the world to our small baking team!
          </p>
          
          <div className="inline-flex items-center space-x-1 text-bakery-gold text-xs font-mono mt-4">
            <Award className="w-3.5 h-3.5" />
            <span className="uppercase tracking-widest font-extrabold">Rated 5.0 Stars by Aucklanders</span>
          </div>
        </div>

      </div>

    </div>
  );
}
