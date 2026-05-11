"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, LayoutGrid, ArrowRight } from "lucide-react";

const pages = [
  { slug: "smm", name: "SMM Landing Page", description: "Social Media Marketing management" },
  { slug: "ugc", name: "UGC Landing Page", description: "UGC Content & ROAS focus" },
  { slug: "brandkit", name: "BrandKit Landing Page", description: "Brand Identity & Launch focus" },
];

export default function LandingPagesListPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className="flex items-center gap-2 text-sm font-bold text-primary mb-2 uppercase tracking-widest">
            <LayoutGrid size={14} />
            Landing Pages
        </div>
        <h1 className="text-4xl font-Gilroy font-bold text-black mb-3">Manage Landing Pages</h1>
        <p className="text-gray-500 font-Inter font-medium">Select a landing page to update its unique marketing content and media slots.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pages.map((page) => (
          <Link
            key={page.slug}
            href={`/admin/landing-pages/${page.slug}`}
            className="group relative bg-white p-8 rounded-[32px] border border-gray-100 hover:border-black/5 transition-all duration-500 hover:shadow-2xl hover:shadow-black/5 flex flex-col h-full overflow-hidden"
          >
             {/* Decorative Background Accent */}
             <div className="absolute -right-4 -top-4 w-24 h-24 bg-gray-50 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors duration-500 opacity-50" />

            <div className={`w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 border border-gray-100 group-hover:bg-black group-hover:border-black transition-all duration-500 relative z-10`}>
              <LayoutGrid size={24} className="text-gray-400 group-hover:text-white transition-colors duration-500" />
            </div>
            
            <h3 className="text-xl font-bold text-black mb-2 font-Gilroy group-hover:translate-x-1 transition-transform relative z-10">{page.name}</h3>
            <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 relative z-10">{page.description}</p>
            
            <div className="mt-auto flex items-center text-black font-bold text-sm tracking-tight relative z-10">
              Edit Landing Page
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform duration-500" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
