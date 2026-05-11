"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw, Trash2, Plus, Star, Quote, ShieldCheck, Sparkles, User, UserPlus, Upload } from "lucide-react";
import UploadPopup from "@/components/admin/UploadPopup";

const EMPTY_T = {
  name: "",
  role: "",
  content: "",
  gradient: "purple",
  rating: 5,
  image: "",
  orbitSrc: "",
  orbitAlt: "",
  orbitRing: "none",
  orbitAngle: 0,
  orbitWidth: 56,
  orbitHeight: 56,
  featured: false,
  order: 0,
};

export default function AdminTestimonials() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<any>(EMPTY_T);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadField, setUploadField] = useState<string | null>(null);

  function load() {
    setLoading(true);
    fetch("/api/admin/testimonials")
      .then((r) => r.json())
      .then((d) => {
        setItems(Array.isArray(d) ? d : []);
        setLoading(false);
      });
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: any) {
    setForm(item);
    setEditingId(item._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function startNew() {
    setForm(EMPTY_T);
    setEditingId("new");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSave() {
    setSaving(true);
    if (editingId === "new") {
      await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`/api/admin/testimonials/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    await fetch("/api/revalidate?tag=testimonials", { method: "POST" });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setEditingId(null);
    load();
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    await fetch("/api/revalidate?tag=testimonials", { method: "POST" });
    load();
  }

  const I = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const L = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";

  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-pink-50 text-[10px] font-bold text-pink-600 uppercase tracking-widest">
              Social Proof
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Testimonials</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Build trust by showcasing <span className="text-black font-bold">{items.length}</span> success stories.
          </p>
        </div>
        <button
          onClick={startNew}
          className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
          <UserPlus size={18} strokeWidth={3} />
          <span>Add New Testimony</span>
        </button>
      </div>

      {/* Form Modal / Inline Editor */}
      {editingId && (
        <div className="mb-12 bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-2xl shadow-black/5 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Quote size={80} className="text-black" />
          </div>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
              <Sparkles size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">
              {editingId === "new" ? "New Voice" : "Refine Voice"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className={L}>Full Name</label>
              <input
                className={I}
                placeholder="e.g. Sarah Jenkins"
                value={form.name}
                onChange={(e) =>
                  setForm((p: any) => ({ ...p, name: e.target.value }))
                }
              />
            </div>
            <div>
              <label className={L}>Professional Identity (Role / Co)</label>
              <input
                className={I}
                placeholder="e.g. CMO at Global Tech"
                value={form.role}
                onChange={(e) =>
                  setForm((p: any) => ({ ...p, role: e.target.value }))
                }
              />
            </div>
            <div>
              <label className={L}>Visual Theme (Gradient)</label>
              <select
                className={I}
                value={form.gradient}
                onChange={(e) =>
                  setForm((p: any) => ({ ...p, gradient: e.target.value }))
                }>
                <option value="purple">Royal Purple Spectrum</option>
                <option value="green">Emerald Fusion</option>
              </select>
            </div>
            <div>
              <label className={L}>Avatar Resource</label>
              <div className="flex gap-3 items-center">
                <input
                  className={I}
                  placeholder="https://... or upload →"
                  value={form.image}
                  onChange={(e) =>
                    setForm((p: any) => ({ ...p, image: e.target.value }))
                  }
                />
                <button
                  type="button"
                  onClick={() => setUploadField("image")}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"
                >
                  <Upload size={14} strokeWidth={2.5} />
                  Upload
                </button>
              </div>
              {form.image && (
                <div className="mt-2 w-14 h-14 rounded-2xl overflow-hidden border border-gray-100">
                  <img src={form.image} alt="" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <label className={L}>Satisfaction Score (1–5 Stars)</label>
              <input
                type="number"
                min={1}
                max={5}
                className={I}
                value={form.rating}
                onChange={(e) =>
                  setForm((p: any) => ({
                    ...p,
                    rating: Number(e.target.value),
                  }))
                }
              />
            </div>
            <div>
              <label className={L}>Priority Index (Order)</label>
              <input
                type="number"
                className={I}
                value={form.order}
                onChange={(e) =>
                  setForm((p: any) => ({ ...p, order: Number(e.target.value) }))
                }
              />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className={L}>Testimonial Core Content</label>
              <textarea
                rows={4}
                className={I}
                placeholder="Paste the client perspective here..."
                value={form.content}
                onChange={(e) =>
                  setForm((p: any) => ({ ...p, content: e.target.value }))
                }
              />
            </div>
            
            <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-3xl border border-gray-100">
               <div className="md:col-span-2 flex items-center justify-between mb-2">
                 <h3 className="text-xs font-black text-black uppercase tracking-widest">Orbit Decoration Logic</h3>
                 <select
                  className="bg-white border border-gray-200 rounded-lg text-[10px] font-bold px-3 py-1 outline-none"
                  value={form.orbitRing}
                  onChange={(e) =>
                    setForm((p: any) => ({ ...p, orbitRing: e.target.value }))
                  }>
                  <option value="none">No Decoration</option>
                  <option value="inner">Inner Orbit</option>
                  <option value="outer">Outer Orbit</option>
                </select>
               </div>
               
               {form.orbitRing !== "none" && (
                <>
                  <div className="md:col-span-2 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-left-2 transition-all">
                    <div>
                      <label className={L}>Orbit Icon</label>
                      <div className="flex gap-2 items-center">
                        <input className={I} placeholder="https://... or upload ?" value={form.orbitSrc} onChange={(e) => setForm((p: any) => ({ ...p, orbitSrc: e.target.value }))} />
                        <button type="button" onClick={() => setUploadField("orbitSrc")} className="flex-shrink-0 flex items-center gap-1.5 px-3 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"><Upload size={13} strokeWidth={2.5} />Upload</button>
                      </div>
                    </div>
                    <div>
                      <label className={L}>Accessibility Label</label>
                      <input className={I} value={form.orbitAlt} onChange={(e) => setForm((p: any) => ({ ...p, orbitAlt: e.target.value }))} />
                    </div>
                    <div className="grid grid-cols-3 gap-2 col-span-2">
                      <div>
                        <label className={L}>Angle (Deg)</label>
                        <input type="number" className={I} value={form.orbitAngle} onChange={(e) => setForm((p: any) => ({ ...p, orbitAngle: Number(e.target.value) }))} />
                      </div>
                      <div>
                        <label className={L}>W (px)</label>
                        <input type="number" className={I} value={form.orbitWidth} onChange={(e) => setForm((p: any) => ({ ...p, orbitWidth: Number(e.target.value) }))} />
                      </div>
                      <div>
                        <label className={L}>H (px)</label>
                        <input type="number" className={I} value={form.orbitHeight} onChange={(e) => setForm((p: any) => ({ ...p, orbitHeight: Number(e.target.value) }))} />
                      </div>
                    </div>
                  </div>
                </>
               )}
            </div>

            <div className="col-span-1 md:col-span-2 flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <input
                id="featured"
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((p: any) => ({ ...p, featured: e.target.checked }))
                }
                className="h-5 w-5 rounded-lg border-gray-200 text-black focus:ring-black"
              />
              <label htmlFor="featured" className="text-sm font-bold text-black flex items-center gap-2">
                Elevate to Featured Selection
                <Star size={14} className={form.featured ? "text-amber-500 fill-amber-500" : "text-gray-300"} />
              </label>
            </div>
          </div>
          
          {uploadField && (
            <UploadPopup
              setClose={() => setUploadField(null)}
              setUrl={(url) => {
                if (uploadField === "image") setForm((p: any) => ({ ...p, image: url }));
                if (uploadField === "orbitSrc") setForm((p: any) => ({ ...p, orbitSrc: url }));
                setUploadField(null);
              }}
              label={uploadField === "image" ? "Upload Avatar" : "Upload Orbit Icon"}
            />
          )}

          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all active:scale-[0.98]">
              {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
              <span>{saved ? "Synchronized!" : saving ? "Processing..." : "Commit Voice"}</span>
            </button>
            <button
              onClick={() => setEditingId(null)}
              className="px-8 py-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-black text-sm font-bold transition-all">
              Discard Changes
            </button>
          </div>
        </div>
      )}

      {/* List Display */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Compiling Testimonials...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="bg-white border border-gray-100 rounded-[2rem] p-6 group hover:border-black/10 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 flex flex-col relative overflow-hidden">
              
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Quote size={40} />
              </div>

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <User className="text-gray-300" size={24} />
                  )}
                </div>
                <div>
                  <p className="text-base font-bold text-black group-hover:text-primary-2 transition-colors">{item.name}</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mt-1">{item.role}</p>
                </div>
              </div>

              <p className="text-sm font-medium text-gray-600 leading-relaxed line-clamp-4 mb-8 flex-1 italic">
                &quot;{item.content}&quot;
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50 mt-auto">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} fill={i < (item.rating || 5) ? "currentColor" : "none"} className={i >= (item.rating || 5) ? "text-gray-200" : ""} />
                  ))}
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                  <button
                    onClick={() => startEdit(item)}
                    className="p-2 rounded-xl bg-gray-50 hover:bg-black hover:text-white transition-all">
                    <Save size={14} />
                  </button>
                  <button
                    onClick={() => deleteItem(item._id)}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


