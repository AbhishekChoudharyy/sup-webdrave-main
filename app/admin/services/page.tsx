"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, RefreshCw, Layers, ExternalLink } from "lucide-react";

export default function AdminServices() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    fetch("/api/admin/services").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
  }

  useEffect(() => { load(); }, []);

  async function deleteItem(id: string) {
    if (!confirm("Delete this service?")) return;
    await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    await fetch("/api/revalidate?tag=services", { method: "POST" });
    load();
  }

  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto font-Inter">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-primary-2/10 text-[10px] font-bold text-primary-2 uppercase tracking-widest">
              Core Modules
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Services</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            You have <span className="text-black font-bold">{items.length}</span> active service{items.length !== 1 ? "s" : ""} in your catalog.
          </p>
        </div>
        <Link href="/admin/services/new" className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
          <Plus size={18} strokeWidth={3} />
          <span>Create New Service</span>
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Synchronizing Database...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-24 bg-white border border-dashed border-gray-200 rounded-[2.5rem] shadow-sm">
          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-gray-300">
            <Layers size={32} />
          </div>
          <p className="text-black font-bold text-lg">No services found</p>
          <p className="text-muted-foreground text-sm mt-1 mb-8 max-w-xs mx-auto font-medium">Get started by creating your first service offering to show on the website.</p>
          <Link href="/admin/services/new" className="inline-flex items-center gap-2 text-primary-2 font-bold text-sm hover:underline">
            Begin initialization →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {items.map((item) => (
            <div key={item._id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-white border border-gray-100 rounded-3xl hover:border-black/10 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 group">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-sm font-black text-black border border-gray-100 group-hover:bg-primary group-hover:border-primary/20 transition-colors">
                  {item.count || "0"}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-base font-bold text-black group-hover:text-primary-2 transition-colors">{item.name}</p>
                    <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'active' ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Slug:</span>
                    <span className="text-[11px] font-medium text-gray-500">/{item.slug}</span>
                    <span className="text-gray-200">|</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Status:</span>
                    <span className="text-[11px] font-medium text-gray-500">{item.status || "Draft"}</span>
                    {item.howWeWork && item.howWeWork.length > 0 && (
                      <>
                        <span className="text-gray-200">|</span>
                        <span className="px-1.5 py-0.5 rounded-md bg-orange-50 text-[9px] font-black text-orange-600 uppercase tracking-widest border border-orange-100 flex items-center gap-1">
                          <Layers size={8} strokeWidth={3} /> Custom Process
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 sm:mt-0 w-full sm:w-auto">
                <Link href={`/admin/services/${item._id}`} className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-gray-50 hover:bg-black hover:text-white text-black text-xs font-bold flex items-center justify-center gap-2 transition-all">
                  <Pencil size={14} /> Edit
                </Link>
                <button 
                  onClick={() => deleteItem(item._id)} 
                  className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <Trash2 size={14} /> 
                </button>
                <a href={`/services/${item.slug}`} target="_blank" className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:text-black transition-all">
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

