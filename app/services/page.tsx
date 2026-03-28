// {
// type: file_content_new
// fileName: app/services/page.tsx
// }

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const servicesList = [
  { title: "Eye Care", desc: "Advanced LASIK, Cataract, and Retina treatments." },
  { title: "ENT", desc: "Expert care for Ear, Nose, and Throat conditions." },
  { title: "Aesthetics", desc: "Skin, hair, and cosmetic treatments." },
  { title: "Urology", desc: "Comprehensive urological care and surgeries." },
  { title: "Dental", desc: "Complete dental implants, alignments, and care." }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            All <span className="text-[#4FA6D8]">Surgery & Treatment</span> Services
          </h1>
          <p className="text-gray-600 text-lg">
            Browse our LASIK, cataract, ENT, aesthetics, urology and dental treatments and book a free consultation with our care experts across India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h2>
              <p className="text-gray-600 mb-6">{service.desc}</p>
              <Link href="/free-consultation" className="text-[#4FA6D8] font-bold hover:underline">
                Consult Now →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}