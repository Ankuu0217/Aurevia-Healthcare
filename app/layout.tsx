// {
// type: file_content_update
// fileName: app/layout.tsx
// }

import type { Metadata } from "next"; 
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA"; // <--- IMPORT KIYA

export const metadata: Metadata = {
  title: "Aurevia Health Care - Care you can Trust",
  description: "Aurevia Health Care provides expert medical guidance and 24/7 support. Care you can Trust for LASIK, Cataract, and more.",
  icons: {
    icon: "/icon.png",
  },
  verification: {
    google: "uDd9UQLSn8T_CYvZjtuPleLgOwOjUFVWDxKNbp2wmpA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-white">
        <Navbar />
        
        {/* Main Content */}
        {children}

        {/* Global Mega Footer */}
        <Footer /> 

        {/* NEW: Mobile Floating Button added here */}
        <FloatingCTA />
      </body>
    </html>
  );
}