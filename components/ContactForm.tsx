// {
// type: file_content_update
// fileName: components/ContactForm.tsx
// }

"use client";

import { useState, useRef, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Send, Loader2, User, Phone, Activity, ChevronDown, ShieldCheck, MapPin } from "lucide-react";

const serviceOptions = [
  "LASIK Treatment",
  "Cataract Surgery",
  "Sinus Treatment",
  "Tonsillectomy",
  "Septoplasty",
  "Ear Perforation Repair",
  "Rhinoplasty (Nose Job)",
  "Gynecomastia Surgery",
  "Kidney Stone Removal",
  "Dental Treatment",
  "Other / General Inquiry"
];

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // --- APNI ASLI IDs YAHAN DALNA (Wahi purani wali) ---
    const serviceID = "service_99t3hcb";
    const templateID = "template_z1t5gbg";
    const publicKey = "oTUcVeYLoEJEImySX";

    if (formRef.current) {
      emailjs.sendForm(serviceID, templateID, formRef.current, publicKey)
        .then(() => {
          setLoading(false);
          setStatus("success");
          formRef.current?.reset();
          setTimeout(() => setStatus("idle"), 5000);
        }, (error) => {
          setLoading(false);
          setStatus("error");
          console.error("FAILED...", error);
        });
    }
  };

  return (
    <div className="relative max-w-2xl mx-auto mt-12">
      {/* Decorative Blur Background */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-lime-200 rounded-full blur-3xl opacity-50 animate-pulse"></div>

      {/* Main Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header Section - BACK TO ORIGINAL BLUE GRADIENT */}
        <div className="bg-gradient-to-r from-[#4FA6D8] to-blue-500 p-8 text-center text-white">
          <h3 className="text-3xl font-bold mb-2">Book Free Consultation</h3>
          <p className="text-blue-100 text-sm md:text-base">
            Expert medical advice is just a click away. Confidential & Fast.
          </p>
        </div>

        <div className="p-8 md:p-10">
          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            
            {/* Name Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-600 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#4FA6D8] transition-colors" size={20} />
                <input 
                  type="text" 
                  name="user_name" 
                  required 
                  placeholder="Enter patient's name"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-[#4FA6D8] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-gray-800 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Phone Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-600 ml-1">Phone Number</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#4FA6D8] transition-colors" size={20} />
                <input 
                  type="tel" 
                  name="user_phone" 
                  required 
                  placeholder="+91 98765 4XXXX"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-[#4FA6D8] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-gray-800 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* City Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-600 ml-1">City</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#4FA6D8] transition-colors" size={20} />
                <input 
                  type="text" 
                  name="user_city" 
                  required 
                  placeholder="e.g. Delhi, Mumbai"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-[#4FA6D8] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-gray-800 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Service Selection */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-600 ml-1">Select Treatment</label>
              <div className="relative group">
                <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#4FA6D8] transition-colors" size={20} />
                <select 
                  name="message"
                  required
                  defaultValue=""
                  className="w-full pl-12 pr-10 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-[#4FA6D8] focus:ring-4 focus:ring-blue-100 outline-none transition-all appearance-none text-gray-800 font-medium cursor-pointer"
                >
                  <option value="" disabled>Select a Service...</option>
                  {serviceOptions.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>

            {/* Submit Button - BACK TO ORIGINAL BLUE GRADIENT (Animation kept) */}
            <div className="mt-6 p-1">
              <motion.button
                whileHover={{ 
                  scale: 1.03, 
                  y: -4, 
                  boxShadow: "0 20px 40px -10px rgba(79, 166, 216, 0.4)" // Shadow color changed to blue
                }}
                whileTap={{ 
                  scale: 0.96, 
                  y: 2, 
                  boxShadow: "0 5px 10px -5px rgba(79, 166, 216, 0.3)" 
                }}
                disabled={loading}
                type="submit"
                // Image removed, blue gradient restored, text stroke removed.
                className="w-full bg-gradient-to-r from-[#4FA6D8] to-blue-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
              >
                {loading ? (
                  <><Loader2 className="animate-spin" /> Processing...</>
                ) : (
                  <><Send size={20} /> Book Free Consultation</>
                )}
              </motion.button>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-4">
              <ShieldCheck size={14} className="text-green-500" />
              <span>Your data is 100% secure & confidential.</span>
            </div>

            {/* Status Messages */}
            {status === "success" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-center font-medium flex items-center justify-center gap-2">
                ✅ <span>Request Sent! Our expert will call you shortly.</span>
              </motion.div>
            )}
            {status === "error" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-center font-medium">
                ❌ Failed to send. Please verify your details or call us directly.
              </motion.div>
            )}

          </form>
        </div>
      </motion.div>
    </div>
  );
}