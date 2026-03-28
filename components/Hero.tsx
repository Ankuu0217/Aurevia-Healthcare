// {
// type: file_content_update
// fileName: components/Hero.tsx
// }

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Stats from "./Stats";

export default function Hero() {
  return (
    <section className="bg-blue-50">
      {/* FIXED HERE: 
         - Added 'pt-36' for Mobile (navbar height se zyada space)
         - Added 'md:pt-48' for Desktop (taaki text navbar ke niche na chupe)
      */}
      <div className="max-w-7xl mx-auto pt-36 md:pt-48 md:ml-8 pb-16 md:pb-24 grid md:grid-cols-2 gap-8 md:gap-12 items-center px-4 overflow-hidden">

        <motion.div 
          className="self-start"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Main Heading */}
          <h1 className="font-bold font-urbanist whitespace-nowrap">
            <span className="text-[#4FA6D8] text-4xl md:text-7xl font-bold">Aurevia</span>
            <span className="text-gray-900 text-3xl md:text-6xl ml-2 md:ml-4">Health Care</span>
          </h1>

          {/* Subheading */}
          <p className="mt-2 md:mt-4 mb-8 font-urbanist whitespace-nowrap">
            <span className="text-gray-700 text-xl md:text-5xl">Care you can </span>
            <span className="text-[#4FA6D8] font-semibold text-xl md:text-5xl">Trust</span>
          </p>

          {/* --- Feature List --- */}
          <div className="mb-10 bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-blue-100 shadow-lg font-urbanist">
            <ul className="space-y-4">
              {[
                "24/7 trusted medical support",
                "Free consultations for 30+ conditions",
                "Complete assistance throughout your treatment",
                "In-person and online consultations available"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sm md:text-lg text-gray-800 font-medium tracking-wide">
                  <span className="text-lime-600 font-black text-xl mt-0.5">✓</span> 
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Animated Stats Numbers */}
          <Stats />

          <div className="mt-10 flex flex-col sm:flex-row gap-4 font-urbanist">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+919990959440" 
              className="bg-[#4FA6D8] text-white px-8 py-4 rounded-full font-bold shadow-lg text-lg tracking-wide text-center"
            >
              Talk to Expert
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/919990959440"
              className="bg-white border border-gray-200 text-black px-8 py-4 rounded-full font-bold shadow-lg text-lg hover:bg-gray-50 transition-colors tracking-wide text-center"
            >
              WhatsApp
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side Image */}
        <motion.div 
          className="mt-8 md:mt-0 w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
           <Image
             src="/hero-new.jpg"
             alt="Hero"
             width={600}
             height={400}
             className="w-full h-auto rounded-[2rem] shadow-2xl object-cover border-4 border-white"
             priority
           />
        </motion.div>
      
      </div>
    </section>
  );
}