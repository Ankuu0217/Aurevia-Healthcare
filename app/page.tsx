// {
// type: file_content_update
// fileName: app/page.tsx
// }

import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Services from "@/components/Services";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Hero Section (Top Banner) */}
      <Hero />
      
      {/* 2. Top Treatments / Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Top <span className="text-[#4FA6D8]">Surgery & Treatment</span> Specialties
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our most-requested LASIK, ENT, aesthetics, urology and dental treatments with end-to-end support from first consultation to recovery.
          </p>
        </div>
        
        {/* Ye component tumhare saare 10 icons dikhayega */}
        <Services />
      </section>

      {/* 3. About Us Short Section */}
      <AboutSection />

      {/* 4. Call To Action (Bottom Contact Bar) */}
      <CTA />
    </main>
  );
}