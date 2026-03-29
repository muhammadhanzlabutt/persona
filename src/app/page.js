"use client";
import { useEffect, useState } from "react";
import Badge from "@/components/Badge";
import PersonaCard from "@/components/PersonaCard";

export default function Home() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      // Find the scale that fits the 1920x1080 canvas inside the viewport
      const scaleX = window.innerWidth / 1920;
      const scaleY = window.innerHeight / 1080;
      setScale(Math.min(scaleX, scaleY));
    };

    handleResize(); // Initial measurement
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const kristinDemographics = {
    "Age": "27",
    "Education": "Masters in Business",
    "Status": "Single",
    "Occupation": "Sales Manager",
    "Location": "Sydney",
    "Tech Literate": "High"
  };

  const wadeDemographics = {
    "Age": "30",
    "Education": "Masters in Business",
    "Status": "Married",
    "Occupation": "Coffee shop owner",
    "Location": "Capetown",
    "Tech Literate": "High"
  };

  const commonCoreNeeds = [
    "Need to find people with similar skills that can help her tackle company goals.",
    "View all her filings in an overview.",
    "The price of the service is very important."
  ];

  const commonFrustrations = [
    "Price is high related to quality they provide. Currently finds perfect people from past work relations, family, friends and within my circle and online which is tedious.",
    "Not much choice and comparison not available."
  ];

  const commonBrands = ["NASA", "Huawei", "Android", "Sony"];

  return (
    <main className="w-screen h-screen bg-[#523AE8] overflow-hidden flex items-center justify-center font-sans">
      <div
        className="relative shrink-0 flex origin-center selection:bg-white/20"
        style={{
          width: '1920px',
          height: '1080px',
          transform: `scale(${scale})`
        }}
      >

        {/* Left Section */}
        <div className="flex-1 flex flex-col justify-center pl-[120px] z-10 w-[800px] shrink-0">
          <div className="flex items-center gap-[30px] mb-20 ml-[-150px]">
            <Badge
              variant="yellow"
              text="100K+ Used"
              icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>}
            />
            <Badge
              variant="dark"
              text="Light / Dark Mode"
            />
          </div>

          <div className="flex flex-col mb-16 gap-6 ml-[-150px]">
            <h1 className="text-[170px] font-semibold text-white leading-[1.055] tracking-[-0.06em] antialiased p-0 m-0 font-manrope">
              User<br />Persona<br />Template
            </h1>
            <p className="text-[55px] font-[400] text-white tracking-wide opacity-95">
              with auto layout
            </p>
          </div>

          <div className="mt-8 ml-2">
            <Badge variant="white" text="Saroj Shahi" />
          </div>
        </div>

        {/* Right Section: Isometric Image */}
        <div className="relative w-[1120px] h-full flex items-center justify-center pointer-events-none">
          <img
            src="/persona1.png"
            alt="Persona Stack"
            className="w-full h-auto object-contain scale-[1.3] translate-x-32 translate-y-8"
          />
        </div>
      </div>
    </main>
  );
}
