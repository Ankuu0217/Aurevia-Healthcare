// {
// type: file_content_update
// fileName: code thik/components/Footer.tsx
// }

"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, Clock, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white pt-16 pb-8 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- TOP SECTION (Main Info) --- */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Logo & About */}
          <div>
            <div className="mb-6 bg-white p-3 w-fit rounded-lg shadow-lg">
               <Image 
                 src="/logo-new.png" 
                 alt="Aurevia Health Care" 
                 width={180} 
                 height={60} 
                 className="object-contain h-12 w-auto" 
                 unoptimized 
               />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Aurevia Health Care is your trusted partner for expert medical guidance. We simplify your journey to recovery with transparency and care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#4FA6D8] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-[#4FA6D8] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-[#4FA6D8] transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-[#4FA6D8] transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#4FA6D8] uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3 text-gray-300 text-sm font-medium">
              <li><Link href="/" className="hover:text-[#4FA6D8] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#4FA6D8] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#4FA6D8] transition-colors">All Services</Link></li>
              <li><Link href="/contact" className="hover:text-[#4FA6D8] transition-colors">Contact Us</Link></li>
              <li><Link href="/free-consultation" className="hover:text-[#4FA6D8] transition-colors">Book Free Consultation</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#4FA6D8] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-conditions" className="hover:text-[#4FA6D8] transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Col 3: Top Treatments */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#4FA6D8] uppercase tracking-wider">Our Treatments</h3>
            <ul className="space-y-3 text-gray-300 text-sm font-medium">
              <li><Link href="/services/lasik" className="hover:text-[#4FA6D8] transition-colors">LASIK Surgery</Link></li>
              <li><Link href="/services/cataract" className="hover:text-[#4FA6D8] transition-colors">Cataract Treatment</Link></li>
              <li><Link href="/services/kidney-stone" className="hover:text-[#4FA6D8] transition-colors">Kidney Stone Removal</Link></li>
              <li><Link href="/services/gynecomastia" className="hover:text-[#4FA6D8] transition-colors">Gynecomastia Surgery</Link></li>
              <li><Link href="/services/rhinoplasty" className="hover:text-[#4FA6D8] transition-colors">Rhinoplasty (Nose Job)</Link></li>
              <li><Link href="/services/dental" className="hover:text-[#4FA6D8] transition-colors">Dental Implants</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Info (UPDATED NUMBERS) */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#4FA6D8] uppercase tracking-wider">Get in Touch</h3>
            <ul className="space-y-4 text-gray-300 text-sm">
              
              <li className="flex items-start gap-3">
                <Mail className="text-[#4FA6D8] shrink-0" size={18} />
                <a href="mailto:info@aureviahealthcare.com" className="hover:text-[#4FA6D8] transition-colors">
                  info@aureviahealthcare.com
                </a>
              </li>
              
              {/* Phone Numbers Updated */}
              <li className="flex items-start gap-3">
                <Phone className="text-[#4FA6D8] shrink-0" size={18} />
                <div className="flex flex-col gap-1">
                  <a href="tel:+919990959440" className="hover:text-[#4FA6D8] transition-colors">
                    +91 99909 59440
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="text-[#4FA6D8] shrink-0" size={18} />
                <span>Available 24/7 for Support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Filler */}
        <div className="border-t border-gray-700 my-8"></div>
        
        {/* Location Links */}
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm border-l-4 border-[#4FA6D8] pl-3">LASIK Locations</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/services/lasik/delhi" className="hover:text-white">Lasik Treatment in Delhi</Link></li>
              <li><Link href="/services/lasik/gurgaon" className="hover:text-white">Lasik Treatment in Gurgaon</Link></li>
              <li><Link href="/services/lasik/noida" className="hover:text-white">Lasik Treatment in Noida</Link></li>
              <li><Link href="/services/lasik/mumbai" className="hover:text-white">Lasik Treatment in Mumbai</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm border-l-4 border-[#4FA6D8] pl-3">Cataract Locations</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/services/cataract/delhi" className="hover:text-white">Cataract Surgery in Delhi</Link></li>
              <li><Link href="/services/cataract/gurgaon" className="hover:text-white">Cataract Surgery in Gurgaon</Link></li>
              <li><Link href="/services/cataract/noida" className="hover:text-white">Cataract Surgery in Noida</Link></li>
              <li><Link href="/services/cataract/mumbai" className="hover:text-white">Cataract Surgery in Mumbai</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm border-l-4 border-[#4FA6D8] pl-3">Aesthetic Locations</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/services/gynecomastia/delhi" className="hover:text-white">Gynecomastia in Delhi</Link></li>
              <li><Link href="/services/gynecomastia/gurgaon" className="hover:text-white">Gynecomastia in Gurgaon</Link></li>
              <li><Link href="/services/rhinoplasty/noida" className="hover:text-white">Rhinoplasty in Noida</Link></li>
              <li><Link href="/services/rhinoplasty/mumbai" className="hover:text-white">Rhinoplasty in Mumbai</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm border-l-4 border-[#4FA6D8] pl-3">Procedures Locations</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/services/kidney-stone/delhi" className="hover:text-white">Kidney Stone in Delhi</Link></li>
              <li><Link href="/services/kidney-stone/gurgaon" className="hover:text-white">Kidney Stone in Gurgaon</Link></li>
              <li><Link href="/services/dental/noida" className="hover:text-white">Dental Implants in Noida</Link></li>
              <li><Link href="/services/dental/mumbai" className="hover:text-white">Dental Implants in Mumbai</Link></li>
            </ul>
          </div>
        </div>

        {/* --- COPYRIGHT --- */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Aurevia Health Care. All rights reserved. | 
            <span className="ml-2 hover:text-white cursor-pointer">Disclaimer</span> | 
            <span className="ml-2 hover:text-white cursor-pointer">Sitemap</span>
          </p>
        </div>

      </div>
    </footer>
  );
}