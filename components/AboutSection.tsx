// {
// type: file_content_update
// fileName: components/AboutSection.tsx
// }

"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block py-1.5 px-4 rounded-full bg-blue-50 text-[#4FA6D8] font-bold tracking-widest text-xs uppercase mb-4 border border-blue-100"
          >
            Discover Aurevia
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
          >
            Care You Can <span className="text-[#4FA6D8]">Trust</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            A future where healthcare feels human—accessible, reliable, and built entirely around patient trust.
          </motion.p>
        </div>

        {/* MISSION & VISION */}
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="bg-white border border-gray-100 shadow-xl rounded-[2.5rem] p-10 hover:-translate-y-2 transition-transform duration-300"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-4">
              <span className="bg-blue-50 text-[#4FA6D8] p-4 rounded-2xl text-2xl">🎯</span>
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              We exist to guide patients with clarity and care, transforming uncertainty into confidence through transparent healthcare support.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.1 }} 
            className="bg-white border border-gray-100 shadow-xl rounded-[2.5rem] p-10 hover:-translate-y-2 transition-transform duration-300"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-4">
              <span className="bg-blue-50 text-[#4FA6D8] p-4 rounded-2xl text-2xl">👁️</span>
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Aurevia Health Care is a patient-focused healthcare support platform committed to guiding individuals through informed medical decisions. We combine medical expertise, transparent processes, and compassionate care.
            </p>
          </motion.div>
        </div>

        {/* WHY CHOOSE AUREVIA */}
        <div className="mt-24">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-center text-gray-900"
          >
            Why Choose <span className="text-[#4FA6D8]">Aurevia</span>
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white border border-gray-100 shadow-lg rounded-[2rem] p-8 text-center hover:shadow-2xl transition-shadow">
              <div className="bg-blue-50 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-3xl">❤️</div>
              <h4 className="font-bold text-xl text-gray-900">Patient-First Care</h4>
              <p className="mt-4 text-gray-600 leading-relaxed">Every recommendation is focused on what is genuinely best for the patient.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white border border-gray-100 shadow-lg rounded-[2rem] p-8 text-center hover:shadow-2xl transition-shadow">
              <div className="bg-blue-50 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-3xl">🔍</div>
              <h4 className="font-bold text-xl text-gray-900">Transparent Guidance</h4>
              <p className="mt-4 text-gray-600 leading-relaxed">Clear communication, honest advice, and no unnecessary procedures.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white border border-gray-100 shadow-lg rounded-[2rem] p-8 text-center hover:shadow-2xl transition-shadow">
              <div className="bg-blue-50 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-3xl">🤝</div>
              <h4 className="font-bold text-xl text-gray-900">Trusted Medical Network</h4>
              <p className="mt-4 text-gray-600 leading-relaxed">We connect you with verified doctors and quality healthcare providers.</p>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}