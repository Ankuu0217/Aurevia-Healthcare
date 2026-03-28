// {
// type: file_content_update
// fileName: code thik/components/CTA.tsx
// }

"use client";

import { PhoneCall, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="bg-blue-100 py-24">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold">Get Expert Guidance for Your Treatment</h2>
        <p className="mt-4 text-lg text-gray-700">Talk to our care experts anytime.</p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">
          {/* UPDATED: Talk to Expert */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="tel:+919990959440"
            className="animate-btn bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-3 justify-center"
          >
            <PhoneCall size={20} />
            Talk to Expert
          </motion.a>

          {/* UPDATED: WhatsApp */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/919990959440"
            className="animate-btn bg-green-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-3 justify-center"
          >
            <MessageCircle size={20} />
            Connect on WhatsApp
          </motion.a>
        </div>
      </div>
    </section>
  );
}