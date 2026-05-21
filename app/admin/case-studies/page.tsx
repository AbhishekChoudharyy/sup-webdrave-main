"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, RefreshCw, Briefcase, ExternalLink, ShieldCheck, Home, GripVertical, Upload, Save } from "lucide-react";
import SortableList from "@/components/admin/SortableList";
import UploadPopup from "@/components/admin/UploadPopup";

export default function AdminCaseStudies() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  
  const [uploadOpen, setUploadOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");

  const [activeLogoId, setActiveLogoId] = useState<string | null>(null);
  const [uploadLogoOpen, setUploadLogoOpen] = useState(false);

  const [homepage, setHomepage] = useState<any>(null);
  const [savingSeo, setSavingSeo] = useState(false);
  const [savedSeo, setSavedSeo] = useState(false);

  function load() {
    setLoading(true);
    fetch("/api/admin/case-studies").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
    fetch("/api/admin/homepage").then((r) => r.json()).then((d) => setHomepage(d));
  }

  useEffect(() => { load(); }, []);

  async function handleSaveSeo() {
    if (!homepage) return;
    setSavingSeo(true);
    try {
      await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(homepage),
      });
      await fetch("/api/revalidate?tag=case-studies", { method: "POST" });
      setSavedSeo(true);
      setTimeout(() => setSavedSeo(false), 2000);
    } catch (e) {
      console.error(e);
    } finally {
      setSavingSeo(false);
    }
  }

  async function deleteItem(id: string) {
    if (!confirm("Remove this case study from the portfolio?")) return;
    await fetch(`/api/admin/case-studies/${id}`, { method: "DELETE" });
    await fetch("/api/revalidate?tag=case-studies", { method: "POST" });
    load();
  }

  async function saveOrder(ordered: any[]) {
    setSaving(true);
    const payload = ordered.map((item, i) => ({ _id: item._id, order: i }));
    await fetch("/api/admin/case-studies", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000);
  }

  async function updateThumbnail(id: string, url: string) {
    setSaving(true);
    try {
      await fetch(`/api/admin/case-studies/${id}`, { 
        method: "PUT", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageSrc: url }) 
      });
      await fetch("/api/revalidate?tag=case-studies", { method: "POST" });
      setItems(items.map(item => item._id === id ? { ...item, imageSrc: url } : item));
      setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error(e);
      setSaving(false);
    }
  }

  async function updateLogo(id: string, url: string) {
    setSaving(true);
    try {
      await fetch(`/api/admin/case-studies/${id}`, { 
        method: "PUT", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logoSrc: url }) 
      });
      await fetch("/api/revalidate?tag=case-studies", { method: "POST" });
      setItems(items.map(item => item._id === id ? { ...item, logoSrc: url } : item));
      setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error(e);
      setSaving(false);
    }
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
            {saving && (
               <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 animate-in fade-in slide-in-from-right-2">
                 <RefreshCw size={12} className="animate-spin text-gray-400" />
                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Syncing Data</span>
               </div>
            )}
            {saved && (
               <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 animate-in fade-in slide-in-from-right-2">
                 <ShieldCheck size={12} className="text-emerald-500" />
                 <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Success</span>
               </div>
            )}
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Portfolio Management</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Display your excellence. <span className="text-black font-bold">Drag to reorder or update thumbnails.</span>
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

      {/* Case Studies Listing Page SEO */}
      <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-black font-Gilroy">Case Studies Listing Page SEO</h2>
              <p className="text-muted-foreground text-xs font-medium">Configure search engine values for the main /case-studies page</p>
            </div>
          </div>
          <button
            onClick={handleSaveSeo}
            disabled={savingSeo || !homepage}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-xs font-bold transition-all shadow-sm"
          >
            {savingSeo ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
            <span>{savedSeo ? "Saved!" : "Save SEO"}</span>
          </button>
        </div>

        {homepage && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Meta Title</label>
              <input
                className="w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                value={homepage.caseStudiesSeo?.metaTitle ?? ""}
                onChange={(e) => setHomepage((p: any) => ({
                  ...p,
                  caseStudiesSeo: { ...(p.caseStudiesSeo || {}), metaTitle: e.target.value }
                }))}
                placeholder="e.g. Success Stories & Case Studies | SUP"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Meta Description</label>
              <textarea
                rows={2}
                className="w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                value={homepage.caseStudiesSeo?.metaDescription ?? ""}
                onChange={(e) => setHomepage((p: any) => ({
                  ...p,
                  caseStudiesSeo: { ...(p.caseStudiesSeo || {}), metaDescription: e.target.value }
                }))}
                placeholder="e.g. Read how we partner with brands..."
              />
            </div>
          </div>
        )}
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
        <div className="bg-white border border-gray-100 rounded-[3rem] p-6 shadow-sm">
          <div className="px-4 py-3 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <GripVertical size={14} className="text-gray-300" />
                {filter === "All" ? "Full Portfolio" : `${filter} Collection`}
              </h3>
              
              {/* Category Filter Pills */}
              <div className="flex items-center bg-gray-50 p-1 rounded-xl border border-gray-100">
                {["All", "UGC", "SMM"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                      filter === cat 
                        ? "bg-white text-black shadow-sm ring-1 ring-black/5" 
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <span className="text-[10px] font-black text-black px-2 py-1 bg-gray-50 rounded-lg">
              {items.filter(i => filter === "All" || i.serviceName?.toUpperCase() === filter.toUpperCase()).length} Entries
            </span>
          </div>
          <SortableList
            items={items.filter(i => filter === "All" || i.serviceName?.toUpperCase() === filter.toUpperCase())}
            onChange={(ordered) => { 
              // When filtered, we need to map the new order of filtered items 
              // back to the original positions they held in the full list.
              const filteredIndices = items
                .map((item, idx) => (filter === "All" || item.serviceName?.toUpperCase() === filter.toUpperCase() ? idx : -1))
                .filter(idx => idx !== -1);
              
              const newItems = [...items];
              ordered.forEach((item, i) => {
                newItems[filteredIndices[i]] = item;
              });
              
              setItems(newItems); 
              saveOrder(newItems); 
            }}
            renderItem={(item, { attributes, listeners }) => (
              <div key={item._id} className="group flex flex-col md:flex-row md:items-center justify-between p-5 bg-white border border-transparent hover:bg-gray-50/50 hover:border-gray-100 rounded-3xl transition-all duration-300 mb-2 last:mb-0 w-full">
                <div className="flex items-center gap-6">
                  <div 
                    {...attributes} {...listeners}
                    className="cursor-grab active:cursor-grabbing p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-300 hover:text-black"
                  >
                    <GripVertical size={20} />
                  </div>
                  
                  {/* Thumbnail Preview with Upload Button */}
                  <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                    <div className="relative group/thumb w-24 h-12 rounded-xl bg-gray-50 overflow-hidden border border-gray-100 flex-shrink-0">
                      {item.imageSrc ? (
                        <img src={item.imageSrc} alt="" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-200">
                          <Briefcase size={16} />
                        </div>
                      )}
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={() => { setActiveId(item._id); setUploadOpen(true); }}
                          className="p-1.5 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-all border border-white/20"
                          title="Update Thumbnail"
                        >
                          <Upload size={12} />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => { setActiveId(item._id); setUploadOpen(true); }}
                      className="text-[8px] font-bold text-gray-400 hover:text-black uppercase tracking-widest transition-all"
                    >
                      Change Thumb
                    </button>
                  </div>

                  {/* Logo Preview with Upload Button */}
                  <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                    <div className="relative group/logo w-16 h-12 rounded-xl bg-white overflow-hidden border border-gray-100 flex-shrink-0 flex items-center justify-center p-1.5 shadow-sm">
                      {item.logoSrc ? (
                        <img src={item.logoSrc} alt="" className="max-w-full max-h-full object-contain transition-all duration-300 group-hover/logo:scale-105" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300 text-[8px] font-black uppercase tracking-tighter">
                          No Logo
                        </div>
                      )}
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={() => { setActiveLogoId(item._id); setUploadLogoOpen(true); }}
                          className="p-1.5 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-all border border-white/20"
                          title="Update Logo"
                        >
                          <Upload size={12} />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => { setActiveLogoId(item._id); setUploadLogoOpen(true); }}
                      className="text-[8px] font-bold text-gray-400 hover:text-black uppercase tracking-widest transition-all"
                    >
                      Change Logo
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-base font-bold text-black font-Gilroy">{item.brandName}</p>
                      <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter ${item.status === 'published' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">/{item.slug}</p>
                      <span className="w-0.5 h-0.5 rounded-full bg-gray-200 hidden md:block" />
                      <p className="text-[10px] font-medium text-gray-400">{item.serviceName}</p>
                      {item.showOnHomepage !== false && (
                        <>
                          <span className="w-0.5 h-0.5 rounded-full bg-gray-200 hidden md:block" />
                          <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Home</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mt-4 md:mt-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all">
                  <button
                    onClick={() => toggleHomepage(item._id, item.showOnHomepage)}
                    className={`p-2.5 rounded-xl transition-all border ${item.showOnHomepage !== false ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
                    title={item.showOnHomepage !== false ? "Remove from Homepage" : "Show on Homepage"}
                  >
                    <Home size={14} fill={item.showOnHomepage !== false ? "currentColor" : "none"} />
                  </button>
                  <Link 
                    href={`/admin/case-studies/${item._id}`} 
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 hover:bg-black hover:text-white text-black text-[10px] font-bold transition-all border border-gray-100"
                  >
                    <Pencil size={12} />
                    <span>Edit</span>
                  </Link>
                  <button 
                    onClick={() => deleteItem(item._id)} 
                    className="p-2.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-500 hover:text-white transition-all border border-red-100"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            )}
          />
        </div>
      )}

      {uploadOpen && activeId && (
        <UploadPopup
          setClose={() => { setUploadOpen(false); setActiveId(null); }}
          setUrl={(url) => { updateThumbnail(activeId, url); setUploadOpen(false); setActiveId(null); }}
          label="Update Case Study Thumbnail"
          accept="image/*"
        />
      )}

      {uploadLogoOpen && activeLogoId && (
        <UploadPopup
          setClose={() => { setUploadLogoOpen(false); setActiveLogoId(null); }}
          setUrl={(url) => { updateLogo(activeLogoId, url); setUploadLogoOpen(false); setActiveLogoId(null); }}
          label="Update Case Study Logo"
          accept="image/*"
        />
      )}
    </div>
  );
}
