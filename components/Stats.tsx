"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => setCount(Math.round(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  return (
    <div className="mt-8 grid grid-cols-3 gap-2 md:flex md:items-center md:gap-10">
      
      {/* Item 1 - Doctors (Updated to 200) */}
      <div className="text-center">
        <h3 className="text-2xl md:text-4xl font-bold text-gray-900">
          <Counter value={200} /> <span className="text-lg md:text-2xl font-semibold text-[#4FA6D8]">+</span>
        </h3>
        <p className="text-[10px] md:text-sm font-bold text-gray-500 uppercase tracking-tight">
          Doctors
        </p>
      </div>

      <div className="hidden md:block h-12 w-px bg-gray-300"></div>

      {/* Item 2 - Diseases */}
      <div className="text-center border-x border-gray-200 md:border-none px-2 md:px-0">
        <h3 className="text-2xl md:text-4xl font-bold text-gray-900">
          <Counter value={50} /> <span className="text-lg md:text-2xl font-semibold text-[#4FA6D8]">+</span>
        </h3>
        <p className="text-[10px] md:text-sm font-bold text-gray-500 uppercase tracking-tight">
          Diseases
        </p>
      </div>

      <div className="hidden md:block h-12 w-px bg-gray-300"></div>

      {/* Item 3 - Cities (Updated to 20) */}
      <div className="text-center">
        <h3 className="text-2xl md:text-4xl font-bold text-gray-900">
          <Counter value={20} /> <span className="text-lg md:text-2xl font-semibold text-[#4FA6D8]">+</span>
        </h3>
        <p className="text-[10px] md:text-sm font-bold text-gray-500 uppercase tracking-tight">
          Cities
        </p>
      </div>

    </div>
  );
}