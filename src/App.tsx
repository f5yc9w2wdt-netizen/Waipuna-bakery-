import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollingMarquee from "./components/ScrollingMarquee";
import HomeView from "./components/HomeView";
import MenuView from "./components/MenuView";
import AboutView from "./components/AboutView";
import ReviewsView from "./components/ReviewsView";
import VisitView from "./components/VisitView";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeView setActiveTab={setActiveTab} />;
      case "menu":
        return <MenuView />;
      case "about":
        return <AboutView />;
      case "reviews":
        return <ReviewsView />;
      case "visit":
        return <VisitView />;
      default:
        return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col paper-texture select-text selection:bg-bakery-gold selection:text-bakery-brown">
      
      {/* 1. Header Navigation Component */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. Brand Identity Scrolling Marquee Banner */}
      <ScrollingMarquee />

      {/* 3. Main Immersive View Area with AnimatePresence */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. Bottom Identity Ribbon */}
      <ScrollingMarquee />

      {/* 5. Custom Brand Footnote Footer */}
      <Footer setActiveTab={setActiveTab} />
      
    </div>
  );
}
