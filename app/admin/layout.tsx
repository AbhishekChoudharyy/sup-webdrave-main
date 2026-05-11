"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  Info,
  Briefcase,
  BookOpen,
  Star,
  HelpCircle,
  Image as ImageIcon,
  Phone,
  Users,
  LogOut,
  Menu,
  X,
  ChevronRight,
  FileText,
  LayoutGrid,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/homepage", icon: Home, label: "Homepage" },
  { href: "/admin/about", icon: Info, label: "About Us" },
  { href: "/admin/services", icon: Briefcase, label: "Services" },
  { href: "/admin/case-studies", icon: BookOpen, label: "Case Studies" },
  { href: "/admin/showcase", icon: LayoutGrid, label: "Showcase Grid" },
  { href: "/admin/blogs", icon: FileText, label: "Blogs" },
  { href: "/admin/testimonials", icon: Star, label: "Testimonials" },
  { href: "/admin/faqs", icon: HelpCircle, label: "FAQs" },
  { href: "/admin/marquee-logos", icon: ImageIcon, label: "Marquee Logos" },
  { href: "/admin/contact", icon: Phone, label: "Contact" },
  { href: "/admin/team", icon: Users, label: "Team" },
  { href: "/admin/landing-pages", icon: LayoutGrid, label: "Landing Pages" },
];

function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
  }

  return (
    <div className="flex flex-col h-full w-72 bg-white border-r border-gray-100 font-Inter overflow-y-auto scrollbar-default">
      {/* Logo - now part of the scrollable area so it doesn't get cut off on short screens */}
      <div className="flex items-center justify-between p-6 mb-2 shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-2xl font-ClashDisplay font-semibold tracking-tight text-black">
            SUP
          </Link>
          <div className="h-4 w-px bg-gray-200 mx-1" />
          <div>
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em]">Admin</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-black lg:hidden bg-gray-50 rounded-lg">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-2 space-y-1.5 pb-8">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[15px] font-semibold transition-all duration-300 group ${
                active
                  ? "bg-black text-white shadow-xl shadow-black/5"
                  : "text-gray-500 hover:text-black hover:bg-gray-50"
              }`}
            >
              <div className={`transition-colors duration-300 ${active ? "text-primary" : "text-gray-400 group-hover:text-black"}`}>
                <Icon size={20} strokeWidth={2.5} />
              </div>
              {label}
              {active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}

        {/* Logout at bottom */}
        <div className="pt-4 mt-4 border-t border-gray-50">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3.5 px-4 py-3 w-full rounded-2xl text-[15px] font-semibold text-red-500 hover:bg-red-50 transition-all duration-300 group"
          >
            <div className="text-red-400 group-hover:text-red-600 transition-colors">
              <LogOut size={20} strokeWidth={2.5} />
            </div>
            Sign Out
          </button>
        </div>
      </nav>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-black flex font-Inter">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-none sticky top-0 h-screen">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-md" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 shadow-2xl animate-in slide-in-from-left duration-300">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-100 bg-white/80 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-gray-500 hover:text-black bg-gray-50 rounded-lg"
            >
              <Menu size={20} />
            </button>
            <p className="text-xl font-bold text-black font-ClashDisplay tracking-tight">SUP Admin</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold">
            AD
          </div>
        </div>
        
        <main className="flex-1 overflow-y-auto relative bg-[#FDFDFD]">
          {/* Subtle Background Accents */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-2/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full -z-10 pointer-events-none" />
          
          <div className="relative z-10 min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

