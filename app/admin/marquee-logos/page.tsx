"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw, Trash2, Plus, GripVertical, Image as ImageIcon, Sparkles, ShieldCheck, Upload } from "lucide-react";
import SortableList from "@/components/admin/SortableList";
import UploadPopup from "@/components/admin/UploadPopup";

export default function AdminMarqueeLogos() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newSrc, setNewSrc] = useState("");
  const [newAlt, setNewAlt] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  function load() {
    setLoading(true);
    fetch("/api/admin/marquee").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
  }

  async function updateLogoImage(id: string, src: string) {
    setSaving(true);
    try {
      await fetch(`/api/admin/marquee/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src }),
      });
      await fetch("/api/revalidate?tag=marquee", { method: "POST" });
      setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error("Error updating marquee logo:", e);
    } finally {
      setSaving(false);
      load();
    }
  }

  useEffect(() => { load(); }, []);

  async function addLogo() {
    if (!newSrc) return;
    setSaving(true);
    try {
      await fetch("/api/admin/marquee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src: newSrc, alt: newAlt }),
      });
      await fetch("/api/revalidate?tag=marquee", { method: "POST" });
      setNewSrc("");
      setNewAlt("");
      setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error("Error adding marquee logo:", e);
    } finally {
      setSaving(false);
      load();
    }
  }

  async function deleteLogo(id: string) {
    if (!confirm("Remove this brand from the marquee?")) return;
    setSaving(true);
    try {
      await fetch(`/api/admin/marquee/${id}`, { method: "DELETE" });
      await fetch("/api/revalidate?tag=marquee", { method: "POST" });
      setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error("Error deleting marquee logo:", e);
    } finally {
      setSaving(false);
      load();
    }
  }

  async function saveOrder(ordered: any[]) {
    setSaving(true);
    try {
      const payload = ordered.map((item, i) => ({ _id: item._id, order: i }));
      await fetch("/api/admin/marquee", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      await fetch("/api/revalidate?tag=marquee", { method: "POST" });
      setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error("Error saving marquee order:", e);
    } finally {
      setSaving(false);
    }
  }

  const I = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const labelClass = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";

  return (
    <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-violet-50 text-[10px] font-bold text-violet-600 uppercase tracking-widest">
              Fluid Grid
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Brand Gallery</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Visual sequence for the infinite marquee module. <span className="text-black font-bold">Drag to reorder logic.</span>
          </p>
        </div>
        <div className="flex items-center gap-4">
          {saving && (
             <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-100 animate-in fade-in slide-in-from-right-2">
               <RefreshCw size={14} className="animate-spin text-gray-400" />
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Saving State</span>
             </div>
          )}
          {saved && (
             <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 animate-in fade-in slide-in-from-right-2">
               <ShieldCheck size={14} className="text-emerald-500" />
               <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Synchronized</span>
             </div>
          )}
        </div>
      </div>

      {/* Add new Module */}
      <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm mb-10 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
            <Plus size={18} strokeWidth={3} />
          </div>
          <h2 className="text-xl font-bold text-black font-Gilroy text-base uppercase">Register New Asset</h2>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className={labelClass}>Asset Path (Src)</label>
            <div className="flex gap-3 items-center">
              <input className={I} placeholder="/brand/logo-asset.svg or upload →" value={newSrc} onChange={(e) => setNewSrc(e.target.value)} />
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"
              >
                <Upload size={14} strokeWidth={2.5} />
                Upload
              </button>
            </div>
            {newSrc && (
              <div className="mt-2 w-16 h-12 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                <img src={newSrc} className="max-w-full max-h-full object-contain" alt="Preview" />
              </div>
            )}
          </div>
          <div className="w-full md:w-64">
             <label className={labelClass}>Identity (Alt Text)</label>
             <input className={I} placeholder="e.g. Nike Logo" value={newAlt} onChange={(e) => setNewAlt(e.target.value)} />
          </div>
          <button 
            onClick={addLogo} 
            className="md:self-end h-[54px] px-8 rounded-2xl bg-black hover:bg-gray-800 text-white font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-black/10 flex items-center justify-center gap-2"
          >
            <Plus size={18} strokeWidth={3} />
            Append Asset
          </button>
        </div>

        {uploadOpen && (
          <UploadPopup
            setClose={() => setUploadOpen(false)}
            setUrl={(url) => { setNewSrc(url); setUploadOpen(false); }}
            label="Upload Logo"
            accept="image/*"
          />
        )}

        {editingItemId && (
          <UploadPopup
            setClose={() => setEditingItemId(null)}
            setUrl={async (url) => {
              await updateLogoImage(editingItemId, url);
              setEditingItemId(null);
            }}
            label="Change Brand Logo"
            accept="image/*"
          />
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Indexing Assets...</p>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-6 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-50 mb-4 flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <GripVertical size={14} className="text-gray-300" />
              Active Sequence (Ordered)
            </h3>
            <span className="text-[10px] font-black text-black px-2 py-1 bg-gray-50 rounded-lg">{items.length} Modules</span>
          </div>
          <SortableList
            items={items}
            onChange={(ordered) => { setItems(ordered); saveOrder(ordered); }}
            renderItem={(item: any, { attributes, listeners }) => (
              <div className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-all group border border-transparent hover:border-gray-100">
                <div 
                  {...attributes} {...listeners}
                  className="cursor-grab active:cursor-grabbing p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-300 hover:text-black"
                >
                  <GripVertical size={20} />
                </div>
                <div 
                  onClick={() => setEditingItemId(item._id)}
                  className="w-16 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center p-2 shadow-sm overflow-hidden flex-shrink-0 cursor-pointer group/logo relative hover:border-black transition-all"
                  title="Click to change logo image"
                >
                  {item.src ? (
                    <img 
                      src={item.src} 
                      alt={item.alt} 
                      className="w-full h-full object-contain group-hover/logo:opacity-30 transition-opacity" 
                      onError={(e) => { (e.target as HTMLImageElement).parentElement!.classList.add('bg-red-50'); (e.target as HTMLImageElement).style.opacity = "0.2"; }} 
                    />
                  ) : (
                    <ImageIcon className="text-gray-200 group-hover/logo:opacity-30 transition-opacity" size={20} />
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/logo:opacity-100 transition-opacity rounded-xl">
                    <Upload size={14} className="text-white animate-pulse" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-black truncate">{item.alt || "Brand Asset"}</p>
                  <p className="text-[10px] font-medium text-gray-400 truncate mt-0.5">{item.src}</p>
                </div>
                <button 
                  onClick={() => deleteLogo(item._id)} 
                  className="p-3 rounded-xl bg-red-50 text-red-400 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                  title="Remove Logo"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          />
        </div>
      )}
    </div>
  );
}

