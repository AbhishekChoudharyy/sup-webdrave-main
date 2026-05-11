"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import NextImage from "next/image";
import { Home, Info, Briefcase, BookOpen, Star, HelpCircle, Image as ImageIcon, Phone, Users, ArrowRight, Activity, TrendingUp, Workflow, LayoutGrid, ExternalLink } from "lucide-react";

const sections = [
  { href: "/admin/homepage", icon: Home, label: "Homepage", color: "violet" },
  { href: "/admin/about", icon: Info, label: "About Us", color: "blue" },
  { href: "/admin/services", icon: Briefcase, label: "Services", color: "emerald" },
  { href: "/admin/how-we-work", icon: Workflow, label: "How We Work", color: "purple" },
  { href: "/admin/case-studies", icon: BookOpen, label: "Case Studies", color: "amber" },
  { href: "/admin/showcase", icon: LayoutGrid, label: "Showcase Grid", color: "indigo" },
  { href: "/admin/testimonials", icon: Star, label: "Testimonials", color: "pink" },
  { href: "/admin/faqs", icon: HelpCircle, label: "FAQs", color: "cyan" },
  { href: "/admin/marquee-logos", icon: ImageIcon, label: "Marquee Logos", color: "orange" },
  { href: "/admin/contact", icon: Phone, label: "Contact", color: "teal" },
  { href: "/admin/team", icon: Users, label: "Team", color: "rose" },
];

const colorMap: Record<string, string> = {
  violet: "bg-violet-50 text-violet-600 border-violet-100",
  blue: "bg-blue-50 text-blue-600 border-blue-100",
  emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
  purple: "bg-purple-50 text-purple-600 border-purple-100",
  amber: "bg-amber-50 text-amber-600 border-amber-100",
  indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
  pink: "bg-pink-50 text-pink-600 border-pink-100",
  cyan: "bg-cyan-50 text-cyan-600 border-cyan-100",
  orange: "bg-orange-50 text-orange-600 border-orange-100",
  teal: "bg-teal-50 text-teal-600 border-teal-100",
  rose: "bg-rose-50 text-rose-600 border-rose-100",
};

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ services: "–", caseStudies: "–", showcase: "–", testimonials: "–", faqs: "–", howWeWork: "–" });

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/services").then((r) => r.json()).catch(() => []),
      fetch("/api/admin/case-studies").then((r) => r.json()).catch(() => []),
      fetch("/api/admin/showcase").then((r) => r.json()).catch(() => []),
      fetch("/api/admin/testimonials").then((r) => r.json()).catch(() => []),
      fetch("/api/admin/faqs").then((r) => r.json()).catch(() => []),
      fetch("/api/admin/how-we-work").then((r) => r.json()).catch(() => []),
    ]).then(([s, cs, sh, t, f, hww]) => {
      setCounts({
        services: Array.isArray(s) ? String(s.length) : "–",
        caseStudies: Array.isArray(cs) ? String(cs.length) : "–",
        showcase: Array.isArray(sh) ? String(sh.length) : "–",
        testimonials: Array.isArray(t) ? String(t.length) : "–",
        faqs: Array.isArray(f) ? String(f.length) : "–",
        howWeWork: Array.isArray(hww) ? String(hww.length) : "–",
      });
    });
  }, []);

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto font-Inter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-black uppercase tracking-widest">
              Overview
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100">
              <TrendingUp size={10} />
              System Online
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-black font-Gilroy tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-3 text-base font-medium max-w-md">
            Welcome back. Here&apos;s a quick overview of your digital ecosystem.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Server Status</p>
            <p className="text-sm font-bold text-black">Production Ready</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-emerald-500">
            <Activity size={20} />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        {[
          { label: "Total Services", value: counts.services, color: "violet", trend: "+2 this month" },
          { label: "Process Steps", value: counts.howWeWork, color: "purple", trend: "Workflow" },
          { label: "Case Studies", value: counts.caseStudies, color: "amber", trend: "Active" },
          { label: "Showcase Items", value: counts.showcase, color: "indigo", trend: "Available" },
          { label: "Testimonials", value: counts.testimonials, color: "pink", trend: "Verified" },
        ].map(({ label, value, color, trend }) => (
          <div key={label} className="group relative bg-white border border-gray-100 rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-gray-50 to-transparent -z-0 opacity-50 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10">
              <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center border transition-transform duration-500 group-hover:scale-110 ${colorMap[color]}`}>
                <Activity size={20} />
              </div>
              <p className="text-4xl font-bold text-black font-Gilroy mb-1">{value}</p>
              <p className="text-sm font-bold text-black mb-4">{label}</p>
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{trend}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sections Grid */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-black font-Gilroy">Navigation Center</h2>
        <div className="h-px flex-1 mx-6 bg-linear-to-r from-gray-100 to-transparent" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map(({ href, icon: Icon, label, color }) => (
          <Link
            key={href}
            href={href}
            className="group relative flex items-center justify-between p-6 bg-white border border-gray-100 rounded-3xl hover:border-black hover:bg-black transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-black/20"
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/10 ${colorMap[color]}`}>
                <Icon size={24} className="transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div>
                <span className="text-base font-bold text-black group-hover:text-white transition-colors duration-300">{label}</span>
                <p className="text-[10px] font-bold text-muted-foreground group-hover:text-white/40 uppercase tracking-widest mt-0.5">Manage Content</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gray-50 group-hover:bg-white/10 flex items-center justify-center transition-all duration-500">
              <ArrowRight size={18} className="text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </div>
          </Link>
        ))}
      </div>

      {/* Build By Section */}
      <div className="mt-16 p-10 rounded-[3rem] relative overflow-hidden group border border-indigo-50/50 shadow-2xl shadow-indigo-100/20 bg-linear-to-br from-[#F8F9FF] via-white to-[#F5F1FF]">
        {/* Animated background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/30 blur-[100px] rounded-full -mr-32 -mt-32 group-hover:scale-125 transition-transform duration-1000" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full -ml-20 -mb-20" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-xl shadow-indigo-100/50 flex items-center justify-center border border-indigo-50 relative group-hover:rotate-2 transition-transform duration-500">
              <NextImage 
                src="/Final Logo.png" 
                alt="Web Drave Logo" 
                width={48} 
                height={48} 
                className="object-contain"
              />
            </div>
            <div className="max-w-xl">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1.5">
                <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Product of Web Drave</span>
                <div className="w-1 h-1 rounded-full bg-indigo-200" />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">Digital Excellence</span>
              </div>
              <h3 className="text-2xl font-bold text-black font-Gilroy mb-2">Developed by Web Drave</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                Modern websites are built with the latest technologies and best practices. 
                We specialize in high-performance digital solutions that scale.
              </p>
            </div>
          </div>
          
          <Link 
            href="https://linktr.ee/webdrave" 
            target="_blank"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white text-black text-sm font-bold shadow-xl shadow-indigo-100/40 border border-indigo-50 hover:bg-black hover:text-white hover:border-black transition-all duration-300 group/btn shrink-0"
          >
            <span>Contact Partners</span>
            <ExternalLink size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

