// {
// type: file_content_update
// fileName: app/about/page.tsx
// }

"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-blue-50 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight"
          >
            About <span className="text-[#4FA6D8]">Aurevia Health Care</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Providing the best medical care for your loved ones with transparency, expertise, and trust.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.1 }} 
            className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/50 hover:-translate-y-2 transition-all shadow-sm hover:shadow-xl"
          >
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#4FA6D8] text-2xl mb-6 shadow-sm border border-gray-100">🏥</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed">
              Aurevia Health Care is a trusted medical assistance platform. We connect you with top-tier specialists and provide end-to-end support for a seamless, transparent, and safe recovery journey.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.2 }} 
            className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/50 hover:-translate-y-2 transition-all shadow-sm hover:shadow-xl"
          >
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#4FA6D8] text-2xl mb-6 shadow-sm border border-gray-100">🎯</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              We exist to guide patients with absolute clarity and care, transforming medical uncertainty into confidence through honest advice and transparent healthcare support.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.3 }} 
            className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/50 hover:-translate-y-2 transition-all shadow-sm hover:shadow-xl"
          >
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#4FA6D8] text-2xl mb-6 shadow-sm border border-gray-100">🚀</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Aim</h2>
            <p className="text-gray-600 leading-relaxed">
              To build a future where healthcare feels truly human—accessible, reliable, and built entirely around patient trust, making quality medical care stress-free for everyone.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}