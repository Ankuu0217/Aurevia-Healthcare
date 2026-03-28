// {
// type: file_content_update
// fileName: code thik/components/Services.tsx
// }

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const services = [
  { title: "LASIK Treatment", slug: "lasik", img: "/services/lasik_02.PNG" },
  { title: "Cataract Surgery", slug: "cataract", img: "/services/cataract_02.PNG" },
  { title: "Sinus Treatment", slug: "sinus", img: "/services/sinus_02.PNG" },
  { title: "Tonsillectomy", slug: "tonsillectomy", img: "/services/tonsil_02.PNG" },
  { title: "Septoplasty", slug: "septoplasty", img: "/services/septoplasty_02.PNG" },
  { title: "Ear Perforation", slug: "ear-perforation", img: "/services/ear_02.PNG" },
  { title: "Rhinoplasty", slug: "rhinoplasty", img: "/services/rhinoplasty_02.PNG" },
  { title: "Gynecomastia", slug: "gynecomastia", img: "/services/gynecomastia_02.PNG" },
  { title: "Kidney Stone", slug: "kidney-stone", img: "/services/kidney_02.PNG" },
  { title: "Dental Treatment", slug: "dental", img: "/services/dental_02.PNG" },
];

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 px-6">
      {services.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}`}> 
          <motion.div
            whileHover={{ y: -10, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer border border-gray-100 rounded-2xl p-8 text-center bg-white shadow-sm flex flex-col items-center justify-center h-full hover:shadow-xl transition-shadow"
          >
            <Image 
              src={s.img} 
              alt={s.title} 
              width={80} 
              height={80} 
              className="rounded-2xl mb-5 object-contain" 
            />
            <p className="font-bold text-gray-800 leading-tight">{s.title}</p>
          </motion.div>
        </Link>
      ))}
    </div>
  );
}