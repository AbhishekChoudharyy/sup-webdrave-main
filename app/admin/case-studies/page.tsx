"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, RefreshCw, Briefcase, ExternalLink, ShieldCheck, Home } from "lucide-react";

export default function AdminCaseStudies() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    fetch("/api/admin/case-studies").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
  }

  useEffect(() => { load(); }, []);

  async function deleteItem(id: string) {
    if (!confirm("Remove this case study from the portfolio?")) return;
    await fetch(`/api/admin/case-studies/${id}`, { method: "DELETE" });
    await fetch("/api/revalidate?tag=case-studies", { method: "POST" });
    load();
  }

  async function toggleHomepage(id: string, current: any) {
    const isCurrentlyOn = current !== false;
    const newValue = !isCurrentlyOn;
    
    // Optimistic update
    setItems(items.map(item => item._id === id ? { ...item, showOnHomepage: newValue } : item));
    
    try {
      await fetch(`/api/admin/case-studies/${id}`, { 
        method: "PUT", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ showOnHomepage: newValue }) 
      });
      await fetch("/api/revalidate?tag=case-studies", { method: "POST" });
    } catch (e) {
      console.error("Failed to update", e);
      load(); // Rollback on error
    }
  }

  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-amber-50 text-[10px] font-bold text-amber-600 uppercase tracking-widest">
              Impact Gallery
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Portfolio Management</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Display your excellence. Manage case studies and success stories.
          </p>
        </div>
        <Link 
          href="/admin/case-studies/new" 
          className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-2xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus size={18} strokeWidth={3} />
          <span>New Case Study</span>
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Loading Success Stories...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-32 bg-white border border-gray-100 rounded-[3rem] shadow-sm">
          <div className="w-16 h-16 rounded-[2rem] bg-gray-50 flex items-center justify-center mx-auto mb-6 text-gray-300">
            <Briefcase size={32} />
          </div>
          <p className="text-black font-bold text-lg">No impact stories yet.</p>
          <p className="text-muted-foreground text-sm mt-1 max-w-xs mx-auto">Start documenting your client success stories to build trust.</p>
          <Link href="/admin/case-studies/new" className="mt-8 inline-flex items-center gap-2 text-black hover:text-primary-2 font-black text-sm uppercase tracking-widest transition-all">
            Add First Entry <Plus size={14} strokeWidth={3} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <div key={item._id} className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-white border border-gray-100 rounded-[2rem] hover:border-black/10 hover:shadow-xl hover:shadow-black/5 transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="relative w-24 h-16 rounded-2xl bg-gray-50 overflow-hidden border border-gray-100 flex-shrink-0">
                  {item.imageSrc ? (
                    <img src={item.imageSrc} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-200">
                      <Briefcase size={20} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-lg font-bold text-black font-Gilroy">{item.brandName}</p>
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-tighter ${item.status === 'published' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">/{item.slug}</p>
                    <span className="w-1 h-1 rounded-full bg-gray-200 hidden md:block" />
                    <p className="text-xs font-medium text-gray-400">{item.serviceName}</p>
                    {item.showOnHomepage !== false && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-gray-200 hidden md:block" />
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Home</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 mt-6 md:mt-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all">
                <button
                  onClick={() => toggleHomepage(item._id, item.showOnHomepage)}
                  className={`p-3 rounded-xl transition-all border ${item.showOnHomepage !== false ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
                  title={item.showOnHomepage !== false ? "Remove from Homepage" : "Show on Homepage"}
                >
                  <Home size={16} fill={item.showOnHomepage !== false ? "currentColor" : "none"} />
                </button>
                <Link 
                  href={`/admin/case-studies/${item._id}`} 
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-50 hover:bg-black hover:text-white text-black text-xs font-bold transition-all border border-gray-100"
                >
                  <Pencil size={14} />
                  <span>Configure</span>
                </Link>
                <button 
                  onClick={() => deleteItem(item._id)} 
                  className="p-3 rounded-xl bg-red-50 hover:bg-red-600 text-red-500 hover:text-white transition-all border border-red-100"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

