// {
// type: file_content_update
// fileName: components/FloatingCTA.tsx
// }

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-4 z-[9999] md:hidden">
      <Link href="/free-consultation">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative group"
        >
          {/* Pulsing Effect Background */}
          <div className="absolute inset-0 bg-[#4FA6D8] rounded-full blur-lg opacity-40 group-hover:opacity-60 animate-pulse"></div>

          {/* Main Button */}
          <div className="relative flex items-center gap-3 bg-gradient-to-r from-[#4FA6D8] to-blue-600 text-white px-6 py-3.5 rounded-full shadow-2xl border-2 border-white/20">
            
            {/* Animated Icon */}
            <motion.div 
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
            >
              <Stethoscope size={24} className="stroke-[2.5px]" />
            </motion.div>

            {/* Stacked Text: Both Lines Same Size & Bold */}
            <div className="flex flex-col items-start leading-none gap-0.5">
              <span className="font-black text-xs uppercase tracking-wider">
                BOOK FREE
              </span>
              <span className="font-black text-xs uppercase tracking-wider">
                CONSULTATION
              </span>
            </div>
            
          </div>
        </motion.div>
      </Link>
    </div>
  );
}