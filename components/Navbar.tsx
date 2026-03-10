"use client";

import { motion } from "framer-motion";
import { Menu, User } from "lucide-react";

export default function Navbar({ onHomeClick }: { onHomeClick?: () => void }) {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 inset-x-0 z-50 p-6 sm:px-12 flex items-center justify-between pointer-events-none"
    >
      <div className="flex items-center pointer-events-auto">
        <button onClick={onHomeClick} className="text-white/80 hover:text-white transition-colors" aria-label="Menu Home">
          <Menu size={24} />
        </button>
      </div>
      
      <div className="flex items-center justify-center absolute inset-x-0 pointer-events-none">
        {/* Simple MARVEL text logo for the reference feel */}
        <span 
          onClick={onHomeClick}
          className="text-white font-black tracking-tighter text-3xl cursor-pointer pointer-events-auto" 
          style={{ transform: "scaleY(1.2)" }}
        >
          MARVEL
        </span>
      </div>

      <div className="flex items-center pointer-events-auto">
        <button className="text-white/80 hover:text-white transition-colors">
          <User size={24} />
        </button>
      </div>
    </motion.nav>
  );
}
