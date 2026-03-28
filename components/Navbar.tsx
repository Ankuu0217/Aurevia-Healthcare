// {
// type: file_content_update
// fileName: components/Navbar.tsx
// }

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { name: "Eye Care", slug: "Eye Care" },
  { name: "ENT", slug: "ENT" },
  { name: "Aesthetics", slug: "Aesthetics" },
  { name: "Urology", slug: "Urology" },
  { name: "Dental", slug: "Dental" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBtnStyle = "relative px-5 py-2.5 rounded-xl bg-white/30 border border-white/50 text-blue-900 font-bold [-webkit-text-stroke:_0.3px_white] shadow-[0_4px_10px_rgba(0,0,0,0.2)] hover:bg-white/50 hover:border-white/70 hover:-translate-y-1 transition-all duration-300 backdrop-blur-md flex items-center gap-2";

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "h-20 md:h-28" : "h-20 md:h-28"
      }`}
    >
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div 
          className={`absolute inset-0 bg-[url('/btn-bg.jpg')] bg-cover bg-center transition-opacity duration-300 
            ${scrolled ? "opacity-100 shadow-xl" : "opacity-100"}
            [mask-image:linear-gradient(to_bottom,black_85%,transparent)]
          `}
        ></div>
        <div className="absolute inset-0 bg-gray-500/10 backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"></div>
        <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-white/0 to-white/5"></div>
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 h-full flex items-center justify-between px-4 md:px-6 max-w-7xl mx-auto">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center shrink-0">
          <Image 
            src="/logo.png"  
            alt="Aurevia Health Care" 
            width={600}          
            height={150} 
            className="h-16 md:h-24 w-auto object-contain cursor-pointer drop-shadow-lg" 
            priority 
            unoptimized 
          />
        </Link>

        {/* --- DESKTOP MENU --- */}
        <div className="hidden md:flex items-center gap-4">
          <div 
            className="relative group h-full flex items-center"
            onMouseEnter={() => setIsServiceOpen(true)}
            onMouseLeave={() => setIsServiceOpen(false)}
          >
            <Link href="/services" className={navBtnStyle}>
              Services 
              <span className={`text-xs transition-transform duration-200 ${isServiceOpen ? "rotate-180" : ""}`}>▼</span>
            </Link>
            
            <AnimatePresence>
              {isServiceOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full mt-2 -left-4 w-64 bg-white/95 backdrop-blur-xl border border-white/50 rounded-2xl shadow-2xl overflow-hidden p-2"
                >
                  {categories.map((cat) => (
                    <Link 
                      key={cat.slug} 
                      href={`/services?category=${cat.slug}`}
                      className="block px-4 py-3 rounded-xl hover:bg-blue-50 text-gray-800 font-medium hover:text-[#4FA6D8] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-2 pt-2">
                     <Link href="/services" className="block px-4 py-3 rounded-xl text-sm text-white font-bold bg-[#4FA6D8] hover:bg-[#3d8cb8] text-center transition-colors shadow-md">View All Services →</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/about" className={navBtnStyle}>About Us</Link>
          <Link href="/contact" className={navBtnStyle}>Contact</Link>
          
          {/* RESTORED: Desktop Button is BACK! */}
          <Link href="/free-consultation" className="ml-2 bg-gradient-to-r from-[#4FA6D8] to-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-[0_4px_15px_rgba(79,166,216,0.5)] hover:shadow-[0_6px_20px_rgba(79,166,216,0.7)] hover:-translate-y-1 active:scale-95 transition-all text-sm md:text-base border border-white/30">
            Book Free Consultation
          </Link>
        </div>

        {/* --- MOBILE RIGHT SIDE --- */}
        <div className="md:hidden flex items-center gap-3">
          {/* Only Hamburger here, no extra button */}
          <button 
            className="p-2.5 text-blue-900 focus:outline-none bg-white/40 rounded-xl backdrop-blur-md border border-white/50 shadow-sm active:scale-95 transition-transform" 
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="space-y-1.5 w-6">
              <span className={`block w-6 h-0.5 bg-blue-900 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`block w-6 h-0.5 bg-blue-900 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
              <span className={`block w-6 h-0.5 bg-blue-900 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </div>
          </button>
        </div>

      </div>

      {/* --- MOBILE DRAWER --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-t border-gray-100 shadow-2xl overflow-hidden absolute top-full left-0 w-full"
          >
            <div className="flex flex-col p-6 gap-4 font-semibold text-lg text-gray-800">
              
              <div className="border-b border-gray-100 pb-4 space-y-2">
                <p className="text-gray-400 text-xs mb-3 uppercase tracking-widest font-bold ml-2">Select Treatment</p>
                {categories.map((cat) => (
                   <Link 
                     key={cat.slug} 
                     href={`/services?category=${cat.slug}`}
                     onClick={() => setIsOpen(false)}
                     className="block py-3 px-4 rounded-xl hover:bg-blue-50 hover:text-[#4FA6D8] transition-colors"
                   >
                     {cat.name}
                   </Link>
                ))}
              </div>

              <Link href="/about" onClick={() => setIsOpen(false)} className="py-3 px-4 rounded-xl hover:bg-blue-50 hover:text-[#4FA6D8] transition-colors">About Us</Link>
              <Link href="/contact" onClick={() => setIsOpen(false)} className="py-3 px-4 rounded-xl hover:bg-blue-50 hover:text-[#4FA6D8] transition-colors">Contact</Link>
              <Link
                href="/free-consultation"
                onClick={() => setIsOpen(false)}
                className="mt-2 py-3 px-4 rounded-xl bg-[#4FA6D8] text-white text-center font-semibold shadow-md hover:bg-[#3d8cb8] transition-colors"
              >
                Book Free Consultation
              </Link>
              
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}