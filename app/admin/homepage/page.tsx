"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw, Home, BarChart3, Layout, ShieldCheck, Sparkles, Upload, BookOpen, Star, Mail, ArrowRight } from "lucide-react";
import UploadPopup from "@/components/admin/UploadPopup";
import CustomVideo from "@/components/small/CustomVideo";

type StatItem = { value: string; label: string; desc: string };

export default function AdminHomepage() {
  const [doc, setDoc] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadField, setUploadField] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/homepage")
      .then((r) => r.json())
      .then((data) => { setDoc(data); setLoading(false); });
  }, []);

  function setField(path: string, value: any) {
    setDoc((prev: any) => {
      const next = { ...prev };
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        obj[keys[i]] = { ...obj[keys[i]] };
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(doc),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to save");
      }

      await fetch("/api/revalidate?tag=homepage", { method: "POST" });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err: any) {
      console.error("Save error:", err);
      alert("Error saving: " + err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] grayscale opacity-50">
      <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Initialising Homepage Modules...</p>
    </div>
  );

  const labelClass = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";
  const inputClass = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const sectionClass = "bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden";

  return (
    <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-primary/10 text-[10px] font-black text-black uppercase tracking-widest">
              Primary Landing
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Homepage Editor</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Global configuration for the main entry point of your digital presence.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
          <span>{saved ? "Synchronized!" : saving ? "Processing..." : "Commit Changes"}</span>
        </button>
      </div>

      <div className="space-y-8">
        {/* Hero */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-black border border-primary/20">
              <Home size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Hero Experience</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Activation Badge (Text)</label>
              <input className={inputClass} value={doc.hero?.badge ?? ""} onChange={(e) => setField("hero.badge", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Main Headline (Line 1)</label>
              <input className={inputClass} value={doc.hero?.titleLine1 ?? ""} onChange={(e) => setField("hero.titleLine1", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Strikethrough Accent</label>
              <input className={inputClass} value={doc.hero?.titleCrossWord ?? ""} onChange={(e) => setField("hero.titleCrossWord", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Main Headline (Line 2 - Part 1)</label>
              <input className={inputClass} value={doc.hero?.titleLine2Parts?.[0] ?? ""} onChange={(e) => {
                const parts = [...(doc.hero?.titleLine2Parts || ["", "", ""])];
                parts[0] = e.target.value;
                setField("hero.titleLine2Parts", parts);
              }} />
            </div>
            <div>
              <label className={labelClass}>Main Headline (Line 2 - Part 2)</label>
              <input className={inputClass} value={doc.hero?.titleLine2Parts?.[1] ?? ""} onChange={(e) => {
                const parts = [...(doc.hero?.titleLine2Parts || ["", "", ""])];
                parts[1] = e.target.value;
                setField("hero.titleLine2Parts", parts);
              }} />
            </div>
            <div>
              <label className={labelClass}>Main Headline (Line 2 - Part 3)</label>
              <input className={inputClass} value={doc.hero?.titleLine2Parts?.[2] ?? ""} onChange={(e) => {
                const parts = [...(doc.hero?.titleLine2Parts || ["", "", ""])];
                parts[2] = e.target.value;
                setField("hero.titleLine2Parts", parts);
              }} />
            </div>
            <div>
              <label className={labelClass}>Primary Action Button</label>
              <input className={inputClass} value={doc.hero?.ctaText ?? ""} onChange={(e) => setField("hero.ctaText", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Supporting Subtitle</label>
              <textarea rows={3} className={inputClass} value={doc.hero?.subtitle ?? ""} onChange={(e) => setField("hero.subtitle", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Overlapping Images */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
              <Upload size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Overlapping Images</h2>
          </div>
          
          <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <h3 className="text-[10px] font-black text-black uppercase tracking-widest mb-6 border-b border-gray-200 pb-3">Image Items</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(doc.hero?.overlappingImages ?? []).map((img: any, idx: number) => (
                <div key={idx} className="p-4 bg-white border border-gray-100 rounded-xl relative">
                  <button type="button" onClick={() => {
                    const oi = [...doc.hero.overlappingImages];
                    oi.splice(idx, 1);
                    setField("hero.overlappingImages", oi);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">Remove</button>
                  <div className="space-y-4 pt-4">
                    <div>
                      <label className={labelClass}>Image URL (Optional)</label>
                      <div className="flex gap-2">
                         <input className={inputClass} value={img.src ?? ""} onChange={(e) => {
                           const oi = [...doc.hero.overlappingImages];
                           oi[idx] = { ...oi[idx], src: e.target.value };
                           setField("hero.overlappingImages", oi);
                         }} placeholder="e.g. /images/..." />
                         <button type="button" onClick={() => setUploadField(`hero.overlappingImages.${idx}`)} className="px-3 bg-gray-100 rounded-xl border hover:bg-gray-200 shrink-0"><Upload size={14} /></button>
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Text Label (Optional)</label>
                      <input className={inputClass} value={img.label ?? ""} onChange={(e) => {
                        const oi = [...doc.hero.overlappingImages];
                        oi[idx] = { ...oi[idx], label: e.target.value };
                        setField("hero.overlappingImages", oi);
                      }} placeholder="e.g. 1K+" />
                    </div>
                    <div>
                      <label className={labelClass}>Background Color</label>
                      <input className={inputClass} type="color" value={img.bgColor ?? "#ffffff"} onChange={(e) => {
                        const oi = [...doc.hero.overlappingImages];
                        oi[idx] = { ...oi[idx], bgColor: e.target.value };
                        setField("hero.overlappingImages", oi);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setField("hero.overlappingImages", [...(doc.hero?.overlappingImages || []), { src: "", label: "", bgColor: "#ffffff" }])} className="mt-6 w-full font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 flex justify-center items-center gap-2 transition-all">
              <span className="text-xl">+</span> Add Overlapping Item
            </button>
          </div>
        </div>

        {/* Hero Magnetic Media */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-pink-500 border border-pink-100">
              <Sparkles size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Magnetic Elements</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Media 1 (Carousel) */}
            <div className="space-y-4 bg-gray-50 p-4 rounded-3xl border border-gray-100">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <h3 className="text-sm font-bold text-black">Left Primary Media Carousel (1)</h3>
                <select className="text-[10px] font-bold border-none bg-transparent focus:ring-0" value={doc.hero?.media1Layout ?? "vertical"} onChange={(e) => setField("hero.media1Layout", e.target.value)}>
                  <option value="vertical">9:16 Vertical</option>
                  <option value="rectangle">4:4 Rectangle</option>
                </select>
              </div>
              {(Array.isArray(doc.hero?.media1) ? doc.hero.media1 : (doc.hero?.media1 ? [doc.hero.media1] : [])).map((m: any, idx: number) => (
                <div key={`m1-${idx}`} className="p-4 bg-white border border-gray-100 rounded-xl relative mt-3">
                  <button type="button" onClick={() => {
                    const nm = [...doc.hero.media1]; nm.splice(idx, 1); setField("hero.media1", nm);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">Remove</button>
                  <div className="space-y-3 pt-4">
                    <div>
                      <label className={labelClass}>Media Type</label>
                      <select className={inputClass} value={m?.type ?? "image"} onChange={(e) => {
                        const nm = [...doc.hero.media1]; nm[idx] = {...nm[idx], type: e.target.value}; setField("hero.media1", nm);
                      }}>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Source URL</label>
                      <div className="flex gap-3 items-center">
                        <input className={inputClass} value={m?.src ?? ""} onChange={(e) => {
                          const nm = [...doc.hero.media1]; nm[idx] = {...nm[idx], src: e.target.value}; setField("hero.media1", nm);
                        }} />
                        <button type="button" onClick={() => setUploadField(`hero.media1.${idx}.src`)} className="shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                          <Upload size={14} strokeWidth={2.5} />Upload
                        </button>
                      </div>
                      {m?.type === "video" && (
                        <div className="mt-3">
                          <label className={labelClass}>Manual Thumbnail</label>
                          <div className="flex gap-2">
                             <input className={inputClass} placeholder="Thumbnail URL..." value={m?.thumbnail || ""} onChange={(e) => {
                               const nm = [...doc.hero.media1]; nm[idx] = {...nm[idx], thumbnail: e.target.value}; setField("hero.media1", nm);
                             }} />
                             <button type="button" onClick={() => setUploadField(`hero.media1.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                          </div>
                        </div>
                      )}
                      {m?.src && (
                        <div className="mt-2 w-20 h-16 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                          {m?.type === "video" ? (
                            <CustomVideo key={m?.src + (m?.thumbnail || "")} src={m?.src} poster={m?.thumbnail} className="max-w-full max-h-full object-contain pointer-events-none" hideControls autoPlay={false} />
                          ) : (
                            <img src={m?.src} className="max-w-full max-h-full object-contain" alt="Preview" />
                          )}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className={labelClass}>Alt Text</label>
                      <input className={inputClass} value={m?.alt ?? ""} onChange={(e) => {
                        const nm = [...doc.hero.media1]; nm[idx] = {...nm[idx], alt: e.target.value}; setField("hero.media1", nm);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setField("hero.media1", [...(Array.isArray(doc.hero?.media1) ? doc.hero.media1 : (doc.hero?.media1 ? [doc.hero.media1] : [])), { src: "", alt: "", type: "image" }])} className="w-full mt-2 font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 transition-all flex justify-center items-center gap-2">
                <span className="text-xl">+</span> Add Media
              </button>
            </div>

            {/* Media 3 (Carousel) */}
            <div className="space-y-4 bg-gray-50 p-4 rounded-3xl border border-gray-100">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <h3 className="text-sm font-bold text-black">Left Secondary Media Carousel (3)</h3>
                <select className="text-[10px] font-bold border-none bg-transparent focus:ring-0" value={doc.hero?.media3Layout ?? "rectangle"} onChange={(e) => setField("hero.media3Layout", e.target.value)}>
                  <option value="vertical">9:16 Vertical</option>
                  <option value="rectangle">4:4 Rectangle</option>
                </select>
              </div>
              {(Array.isArray(doc.hero?.media3) ? doc.hero.media3 : (doc.hero?.media3 ? [doc.hero.media3] : [])).map((m: any, idx: number) => (
                <div key={`m3-${idx}`} className="p-4 bg-white border border-gray-100 rounded-xl relative mt-3">
                  <button type="button" onClick={() => {
                    const nm = [...doc.hero.media3]; nm.splice(idx, 1); setField("hero.media3", nm);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">Remove</button>
                  <div className="space-y-3 pt-4">
                    <div>
                      <label className={labelClass}>Media Type</label>
                      <select className={inputClass} value={m?.type ?? "image"} onChange={(e) => {
                        const nm = [...doc.hero.media3]; nm[idx] = {...nm[idx], type: e.target.value}; setField("hero.media3", nm);
                      }}>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Source URL</label>
                      <div className="flex gap-3 items-center">
                        <input className={inputClass} value={m?.src ?? ""} onChange={(e) => {
                          const nm = [...doc.hero.media3]; nm[idx] = {...nm[idx], src: e.target.value}; setField("hero.media3", nm);
                        }} />
                        <button type="button" onClick={() => setUploadField(`hero.media3.${idx}.src`)} className="shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                          <Upload size={14} strokeWidth={2.5} />Upload
                        </button>
                      </div>
                      {m?.type === "video" && (
                        <div className="mt-3">
                          <label className={labelClass}>Manual Thumbnail</label>
                          <div className="flex gap-2">
                             <input className={inputClass} placeholder="Thumbnail URL..." value={m?.thumbnail || ""} onChange={(e) => {
                               const nm = [...doc.hero.media3]; nm[idx] = {...nm[idx], thumbnail: e.target.value}; setField("hero.media3", nm);
                             }} />
                             <button type="button" onClick={() => setUploadField(`hero.media3.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                          </div>
                        </div>
                      )}
                      {m?.src && (
                        <div className="mt-2 w-20 h-16 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                          {m?.type === "video" ? (
                            <CustomVideo key={m?.src + (m?.thumbnail || "")} src={m?.src} poster={m?.thumbnail} className="max-w-full max-h-full object-contain pointer-events-none" hideControls autoPlay={false} />
                          ) : (
                            <img src={m?.src} className="max-w-full max-h-full object-contain" alt="Preview" />
                          )}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className={labelClass}>Alt Text</label>
                      <input className={inputClass} value={m?.alt ?? ""} onChange={(e) => {
                        const nm = [...doc.hero.media3]; nm[idx] = {...nm[idx], alt: e.target.value}; setField("hero.media3", nm);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setField("hero.media3", [...(Array.isArray(doc.hero?.media3) ? doc.hero.media3 : (doc.hero?.media3 ? [doc.hero.media3] : [])), { src: "", alt: "", type: "image" }])} className="w-full mt-2 font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 transition-all flex justify-center items-center gap-2">
                <span className="text-xl">+</span> Add Media
              </button>
            </div>

            {/* Media 2 (Carousel) */}
            <div className="space-y-4 bg-gray-50 p-4 rounded-3xl border border-gray-100">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <h3 className="text-sm font-bold text-black">Right Primary Media Carousel (2)</h3>
                <select className="text-[10px] font-bold border-none bg-transparent focus:ring-0" value={doc.hero?.media2Layout ?? "vertical"} onChange={(e) => setField("hero.media2Layout", e.target.value)}>
                  <option value="vertical">9:16 Vertical</option>
                  <option value="rectangle">4:4 Rectangle</option>
                </select>
              </div>
              {(Array.isArray(doc.hero?.media2) ? doc.hero.media2 : (doc.hero?.media2 ? [doc.hero.media2] : [])).map((m: any, idx: number) => (
                <div key={`m2-${idx}`} className="p-4 bg-white border border-gray-100 rounded-xl relative mt-3">
                  <button type="button" onClick={() => {
                    const nm = [...doc.hero.media2]; nm.splice(idx, 1); setField("hero.media2", nm);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">Remove</button>
                  <div className="space-y-3 pt-4">
                    <div>
                      <label className={labelClass}>Media Type</label>
                      <select className={inputClass} value={m?.type ?? "image"} onChange={(e) => {
                        const nm = [...doc.hero.media2]; nm[idx] = {...nm[idx], type: e.target.value}; setField("hero.media2", nm);
                      }}>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Source URL</label>
                      <div className="flex gap-3 items-center">
                        <input className={inputClass} value={m?.src ?? ""} onChange={(e) => {
                          const nm = [...doc.hero.media2]; nm[idx] = {...nm[idx], src: e.target.value}; setField("hero.media2", nm);
                        }} />
                        <button type="button" onClick={() => setUploadField(`hero.media2.${idx}.src`)} className="shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                          <Upload size={14} strokeWidth={2.5} />Upload
                        </button>
                      </div>
                      {m?.type === "video" && (
                        <div className="mt-3">
                          <label className={labelClass}>Manual Thumbnail</label>
                          <div className="flex gap-2">
                             <input className={inputClass} placeholder="Thumbnail URL..." value={m?.thumbnail || ""} onChange={(e) => {
                               const nm = [...doc.hero.media2]; nm[idx] = {...nm[idx], thumbnail: e.target.value}; setField("hero.media2", nm);
                             }} />
                             <button type="button" onClick={() => setUploadField(`hero.media2.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                          </div>
                        </div>
                      )}
                      {m?.src && (
                        <div className="mt-2 w-20 h-16 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                          {m?.type === "video" ? (
                            <CustomVideo key={m?.src + (m?.thumbnail || "")} src={m?.src} poster={m?.thumbnail} className="max-w-full max-h-full object-contain pointer-events-none" hideControls autoPlay={false} />
                          ) : (
                            <img src={m?.src} className="max-w-full max-h-full object-contain" alt="Preview" />
                          )}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className={labelClass}>Alt Text</label>
                      <input className={inputClass} value={m?.alt ?? ""} onChange={(e) => {
                        const nm = [...doc.hero.media2]; nm[idx] = {...nm[idx], alt: e.target.value}; setField("hero.media2", nm);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setField("hero.media2", [...(Array.isArray(doc.hero?.media2) ? doc.hero.media2 : (doc.hero?.media2 ? [doc.hero.media2] : [])), { src: "", alt: "", type: "image" }])} className="w-full mt-2 font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 transition-all flex justify-center items-center gap-2">
                <span className="text-xl">+</span> Add Media
              </button>
            </div>

            {/* Media 4 (Carousel) */}
            <div className="space-y-4 bg-gray-50 p-4 rounded-3xl border border-gray-100">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <h3 className="text-sm font-bold text-black">Right Secondary Media Carousel (4)</h3>
                <select className="text-[10px] font-bold border-none bg-transparent focus:ring-0" value={doc.hero?.media4Layout ?? "rectangle"} onChange={(e) => setField("hero.media4Layout", e.target.value)}>
                  <option value="vertical">9:16 Vertical</option>
                  <option value="rectangle">4:4 Rectangle</option>
                </select>
              </div>
              {(Array.isArray(doc.hero?.media4) ? doc.hero.media4 : (doc.hero?.media4 ? [doc.hero.media4] : [])).map((m: any, idx: number) => (
                <div key={`m4-${idx}`} className="p-4 bg-white border border-gray-100 rounded-xl relative mt-3">
                  <button type="button" onClick={() => {
                    const nm = [...doc.hero.media4]; nm.splice(idx, 1); setField("hero.media4", nm);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">Remove</button>
                  <div className="space-y-3 pt-4">
                    <div>
                      <label className={labelClass}>Media Type</label>
                      <select className={inputClass} value={m?.type ?? "image"} onChange={(e) => {
                        const nm = [...doc.hero.media4]; nm[idx] = {...nm[idx], type: e.target.value}; setField("hero.media4", nm);
                      }}>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Source URL</label>
                      <div className="flex gap-3 items-center">
                        <input className={inputClass} value={m?.src ?? ""} onChange={(e) => {
                          const nm = [...doc.hero.media4]; nm[idx] = {...nm[idx], src: e.target.value}; setField("hero.media4", nm);
                        }} />
                        <button type="button" onClick={() => setUploadField(`hero.media4.${idx}.src`)} className="shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                          <Upload size={14} strokeWidth={2.5} />Upload
                        </button>
                      </div>
                      {m?.type === "video" && (
                        <div className="mt-3">
                          <label className={labelClass}>Manual Thumbnail</label>
                          <div className="flex gap-2">
                             <input className={inputClass} placeholder="Thumbnail URL..." value={m?.thumbnail || ""} onChange={(e) => {
                               const nm = [...doc.hero.media4]; nm[idx] = {...nm[idx], thumbnail: e.target.value}; setField("hero.media4", nm);
                             }} />
                             <button type="button" onClick={() => setUploadField(`hero.media4.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                          </div>
                        </div>
                      )}
                      {m?.src && (
                        <div className="mt-2 w-20 h-16 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                          {m?.type === "video" ? (
                            <CustomVideo key={m?.src + (m?.thumbnail || "")} src={m?.src} poster={m?.thumbnail} className="max-w-full max-h-full object-contain pointer-events-none" hideControls autoPlay={false} />
                          ) : (
                            <img src={m?.src} className="max-w-full max-h-full object-contain" alt="Preview" />
                          )}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className={labelClass}>Alt Text</label>
                      <input className={inputClass} value={m?.alt ?? ""} onChange={(e) => {
                        const nm = [...doc.hero.media4]; nm[idx] = {...nm[idx], alt: e.target.value}; setField("hero.media4", nm);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setField("hero.media4", [...(Array.isArray(doc.hero?.media4) ? doc.hero.media4 : (doc.hero?.media4 ? [doc.hero.media4] : [])), { src: "", alt: "", type: "image" }])} className="w-full mt-2 font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 transition-all flex justify-center items-center gap-2">
                <span className="text-xl">+</span> Add Media
              </button>
            </div>

            {/* Media 5 (Carousel) */}
            <div className="space-y-4 bg-gray-50 p-4 rounded-3xl border border-gray-100">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <h3 className="text-sm font-bold text-black">Left Secondary Media Carousel (5)</h3>
                <select className="text-[10px] font-bold border-none bg-transparent focus:ring-0" value={doc.hero?.media5Layout ?? "rectangle"} onChange={(e) => setField("hero.media5Layout", e.target.value)}>
                  <option value="vertical">9:16 Vertical</option>
                  <option value="rectangle">4:4 Rectangle</option>
                </select>
              </div>
              {(Array.isArray(doc.hero?.media5) ? doc.hero.media5 : (doc.hero?.media5 ? [doc.hero.media5] : [])).map((m: any, idx: number) => (
                <div key={`m5-${idx}`} className="p-4 bg-white border border-gray-100 rounded-xl relative mt-3">
                  <button type="button" onClick={() => {
                    const nm = [...doc.hero.media5]; nm.splice(idx, 1); setField("hero.media5", nm);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">Remove</button>
                  <div className="space-y-3 pt-4">
                    <div>
                      <label className={labelClass}>Media Type</label>
                      <select className={inputClass} value={m?.type ?? "image"} onChange={(e) => {
                        const nm = [...doc.hero.media5]; nm[idx] = {...nm[idx], type: e.target.value}; setField("hero.media5", nm);
                      }}>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Source URL</label>
                      <div className="flex gap-3 items-center">
                        <input className={inputClass} value={m?.src ?? ""} onChange={(e) => {
                          const nm = [...doc.hero.media5]; nm[idx] = {...nm[idx], src: e.target.value}; setField("hero.media5", nm);
                        }} />
                        <button type="button" onClick={() => setUploadField(`hero.media5.${idx}.src`)} className="shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                          <Upload size={14} strokeWidth={2.5} />Upload
                        </button>
                      </div>
                      {m?.type === "video" && (
                        <div className="mt-3">
                          <label className={labelClass}>Manual Thumbnail</label>
                          <div className="flex gap-2">
                             <input className={inputClass} placeholder="Thumbnail URL..." value={m?.thumbnail || ""} onChange={(e) => {
                               const nm = [...doc.hero.media5]; nm[idx] = {...nm[idx], thumbnail: e.target.value}; setField("hero.media5", nm);
                             }} />
                             <button type="button" onClick={() => setUploadField(`hero.media5.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                          </div>
                        </div>
                      )}
                      {m?.src && (
                        <div className="mt-2 w-20 h-16 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                          {m?.type === "video" ? (
                            <CustomVideo key={m?.src + (m?.thumbnail || "")} src={m?.src} poster={m?.thumbnail} className="max-w-full max-h-full object-contain pointer-events-none" hideControls autoPlay={false} />
                          ) : (
                            <img src={m?.src} className="max-w-full max-h-full object-contain" alt="Preview" />
                          )}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className={labelClass}>Alt Text</label>
                      <input className={inputClass} value={m?.alt ?? ""} onChange={(e) => {
                        const nm = [...doc.hero.media5]; nm[idx] = {...nm[idx], alt: e.target.value}; setField("hero.media5", nm);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setField("hero.media5", [...(Array.isArray(doc.hero?.media5) ? doc.hero.media5 : (doc.hero?.media5 ? [doc.hero.media5] : [])), { src: "", alt: "", type: "image" }])} className="w-full mt-2 font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 transition-all flex justify-center items-center gap-2">
                <span className="text-xl">+</span> Add Media
              </button>
            </div>

            {/* Media 6 (Carousel) */}
            <div className="space-y-4 bg-gray-50 p-4 rounded-3xl border border-gray-100">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <h3 className="text-sm font-bold text-black">Right Secondary Media Carousel (6)</h3>
                <select className="text-[10px] font-bold border-none bg-transparent focus:ring-0" value={doc.hero?.media6Layout ?? "rectangle"} onChange={(e) => setField("hero.media6Layout", e.target.value)}>
                  <option value="vertical">9:16 Vertical</option>
                  <option value="rectangle">4:4 Rectangle</option>
                </select>
              </div>
              {(Array.isArray(doc.hero?.media6) ? doc.hero.media6 : (doc.hero?.media6 ? [doc.hero.media6] : [])).map((m: any, idx: number) => (
                <div key={`m6-${idx}`} className="p-4 bg-white border border-gray-100 rounded-xl relative mt-3">
                  <button type="button" onClick={() => {
                    const nm = [...doc.hero.media6]; nm.splice(idx, 1); setField("hero.media6", nm);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">Remove</button>
                  <div className="space-y-3 pt-4">
                    <div>
                      <label className={labelClass}>Media Type</label>
                      <select className={inputClass} value={m?.type ?? "image"} onChange={(e) => {
                        const nm = [...doc.hero.media6]; nm[idx] = {...nm[idx], type: e.target.value}; setField("hero.media6", nm);
                      }}>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Source URL</label>
                      <div className="flex gap-3 items-center">
                        <input className={inputClass} value={m?.src ?? ""} onChange={(e) => {
                          const nm = [...doc.hero.media6]; nm[idx] = {...nm[idx], src: e.target.value}; setField("hero.media6", nm);
                        }} />
                        <button type="button" onClick={() => setUploadField(`hero.media6.${idx}.src`)} className="shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                          <Upload size={14} strokeWidth={2.5} />Upload
                        </button>
                      </div>
                      {m?.type === "video" && (
                        <div className="mt-3">
                          <label className={labelClass}>Manual Thumbnail</label>
                          <div className="flex gap-2">
                             <input className={inputClass} placeholder="Thumbnail URL..." value={m?.thumbnail || ""} onChange={(e) => {
                               const nm = [...doc.hero.media6]; nm[idx] = {...nm[idx], thumbnail: e.target.value}; setField("hero.media6", nm);
                             }} />
                             <button type="button" onClick={() => setUploadField(`hero.media6.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                          </div>
                        </div>
                      )}
                      {m?.src && (
                        <div className="mt-2 w-20 h-16 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                          {m?.type === "video" ? (
                            <CustomVideo key={m?.src + (m?.thumbnail || "")} src={m?.src} poster={m?.thumbnail} className="max-w-full max-h-full object-contain pointer-events-none" hideControls autoPlay={false} />
                          ) : (
                            <img src={m?.src} className="max-w-full max-h-full object-contain" alt="Preview" />
                          )}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className={labelClass}>Alt Text</label>
                      <input className={inputClass} value={m?.alt ?? ""} onChange={(e) => {
                        const nm = [...doc.hero.media6]; nm[idx] = {...nm[idx], alt: e.target.value}; setField("hero.media6", nm);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setField("hero.media6", [...(Array.isArray(doc.hero?.media6) ? doc.hero.media6 : (doc.hero?.media6 ? [doc.hero.media6] : [])), { src: "", alt: "", type: "image" }])} className="w-full mt-2 font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 transition-all flex justify-center items-center gap-2">
                <span className="text-xl">+</span> Add Media
              </button>
            </div>
          </div>
        </div>

        {/* Global Badges */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <Star size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Global Badges</h2>
          </div>
          
          <div className="mb-6">
             <label className={labelClass}>Global Badge Prefix Text</label>
             <input className={inputClass} value={doc.globalBadgeText ?? ""} onChange={(e) => setField("globalBadgeText", e.target.value)} />
          </div>

          <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-3">
               <h3 className="text-[10px] font-black text-black uppercase tracking-widest">Badges Components</h3>
               <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                 {doc.globalBadges?.length || 0} / 4 Logos
               </span>
            </div>
            <div className="space-y-4">
              {(doc.globalBadges || []).map((badge: any, i: number) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm relative pt-10 md:pt-5">
                  <button type="button" onClick={() => {
                    const b = [...doc.globalBadges];
                    b.splice(i, 1);
                    setField("globalBadges", b);
                  }} className="absolute top-2 right-2 text-red-500 font-bold hover:bg-red-50 px-3 py-1 rounded-full text-xs">Remove</button>
                  <div>
                    <label className={labelClass}>Image URL</label>
                    <div className="flex gap-2">
                       <input className={inputClass} value={badge.imageSrc ?? ""} onChange={(e) => {
                         const b = [...doc.globalBadges];
                         b[i] = { ...b[i], imageSrc: e.target.value };
                         setField("globalBadges", b);
                       }} />
                       <button type="button" onClick={() => setUploadField(`globalBadges.${i}`)} className="px-3 bg-gray-100 rounded-xl border hover:bg-gray-200"><Upload size={14} /></button>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Alt Text</label>
                    <input className={inputClass} value={badge.imageAlt ?? ""} onChange={(e) => {
                      const b = [...doc.globalBadges];
                      b[i] = { ...b[i], imageAlt: e.target.value };
                      setField("globalBadges", b);
                    }} />
                  </div>
                </div>
              ))}
            </div>
            <button 
              type="button" 
              disabled={(doc.globalBadges?.length || 0) >= 4}
              onClick={() => setField("globalBadges", [...(doc.globalBadges || []), { imageSrc: "", imageAlt: "" }])} 
              className="mt-6 font-Gilroy text-sm font-bold text-black border border-gray-200 bg-white rounded-2xl px-6 py-3 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 w-full transition-all"
            >
              <span className="text-xl">+</span> 
              { (doc.globalBadges?.length || 0) >= 4 ? "Maximum 4 Logos Reached" : "Add Badge Image" }
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <BarChart3 size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Performance Metrics</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className={labelClass}>Abstract Label</label>
              <input className={inputClass} value={doc.stats?.sectionLabel ?? ""} onChange={(e) => setField("stats.sectionLabel", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Prominent Heading</label>
              <input className={inputClass} value={doc.stats?.heading ?? ""} onChange={(e) => setField("stats.heading", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Discovery CTA Text</label>
              <input className={inputClass} value={doc.stats?.ctaText ?? ""} onChange={(e) => setField("stats.ctaText", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Discovery CTA Link</label>
              <input className={inputClass} value={doc.stats?.ctaLink ?? ""} onChange={(e) => setField("stats.ctaLink", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Section Context Narrative</label>
              <textarea rows={3} className={inputClass} value={doc.stats?.bodyText ?? ""} onChange={(e) => setField("stats.bodyText", e.target.value)} />
            </div>
          </div>

          <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <h3 className="text-[10px] font-black text-black uppercase tracking-widest mb-6 border-b border-gray-200 pb-3">Stat Components</h3>
            <div className="space-y-4">
              {(doc.stats?.items ?? []).map((item: StatItem, i: number) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                  <div>
                    <label className={labelClass}>Numeric Value</label>
                    <input className={inputClass} value={item.value} onChange={(e) => {
                      const items = [...doc.stats.items];
                      items[i] = { ...items[i], value: e.target.value };
                      setField("stats.items", items);
                    }} />
                  </div>
                  <div>
                    <label className={labelClass}>Descriptor</label>
                    <input className={inputClass} value={item.label} onChange={(e) => {
                      const items = [...doc.stats.items];
                      items[i] = { ...items[i], label: e.target.value };
                      setField("stats.items", items);
                    }} />
                  </div>
                  <div>
                    <label className={labelClass}>Deep Insight</label>
                    <input className={inputClass} value={item.desc} onChange={(e) => {
                      const items = [...doc.stats.items];
                      items[i] = { ...items[i], desc: e.target.value };
                      setField("stats.items", items);
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Section Heading */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
              <Layout size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Services Module Header</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Abstract Label</label>
              <input className={inputClass} value={doc.services?.sectionLabel ?? ""} onChange={(e) => setField("services.sectionLabel", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Prominent Heading</label>
              <input className={inputClass} value={doc.services?.heading ?? ""} onChange={(e) => setField("services.heading", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Module Briefing</label>
              <textarea rows={2} className={inputClass} value={doc.services?.description ?? ""} onChange={(e) => setField("services.description", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Case Studies Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <BookOpen size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Case Studies Module Header</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Section Number</label>
              <input className={inputClass} value={doc.caseStudies?.sectionNumber ?? ""} onChange={(e) => setField("caseStudies.sectionNumber", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Section Label</label>
              <input className={inputClass} value={doc.caseStudies?.sectionLabel ?? ""} onChange={(e) => setField("caseStudies.sectionLabel", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Part 1</label>
              <input className={inputClass} value={doc.caseStudies?.headingPart1 ?? ""} onChange={(e) => setField("caseStudies.headingPart1", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Italic Word</label>
              <input className={inputClass} value={doc.caseStudies?.headingItalicWord ?? ""} onChange={(e) => setField("caseStudies.headingItalicWord", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Part 2</label>
              <input className={inputClass} value={doc.caseStudies?.headingPart2 ?? ""} onChange={(e) => setField("caseStudies.headingPart2", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Accent Word</label>
              <input className={inputClass} value={doc.caseStudies?.headingAccentWord ?? ""} onChange={(e) => setField("caseStudies.headingAccentWord", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 border border-green-100">
              <Star size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Testimonials Module Header</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Section Number</label>
              <input className={inputClass} value={doc.testimonials?.sectionNumber ?? ""} onChange={(e) => setField("testimonials.sectionNumber", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Section Label</label>
              <input className={inputClass} value={doc.testimonials?.sectionLabel ?? ""} onChange={(e) => setField("testimonials.sectionLabel", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Line 1</label>
              <input className={inputClass} value={doc.testimonials?.headingLine1 ?? ""} onChange={(e) => setField("testimonials.headingLine1", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Count</label>
              <input className={inputClass} value={doc.testimonials?.headingCount ?? ""} onChange={(e) => setField("testimonials.headingCount", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Line 2</label>
              <input className={inputClass} value={doc.testimonials?.headingLine2 ?? ""} onChange={(e) => setField("testimonials.headingLine2", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Intelligence Schema (SEO) */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <ShieldCheck size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Metadata Schema (SEO)</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className={labelClass}>Meta Context Title</label>
              <input className={inputClass} placeholder="Target search phrase..." value={doc.seo?.metaTitle ?? ""} onChange={(e) => setField("seo.metaTitle", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Meta Context Description</label>
              <textarea rows={3} className={inputClass} placeholder="Page essence for discovery engines..." value={doc.seo?.metaDescription ?? ""} onChange={(e) => setField("seo.metaDescription", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Global Contact Us Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 border border-rose-100">
              <Mail size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Global Contact Us Module</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Heading Line 1</label>
              <input className={inputClass} value={doc.contactUs?.headingLine1 ?? ""} onChange={(e) => setField("contactUs.headingLine1", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Heading Italic Word</label>
              <input className={inputClass} value={doc.contactUs?.headingItalicWord ?? ""} onChange={(e) => setField("contactUs.headingItalicWord", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Heading Line 2</label>
              <input className={inputClass} value={doc.contactUs?.headingLine2 ?? ""} onChange={(e) => setField("contactUs.headingLine2", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Description context</label>
              <textarea rows={3} className={inputClass} value={doc.contactUs?.description ?? ""} onChange={(e) => setField("contactUs.description", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>CTA Text</label>
              <input className={inputClass} value={doc.contactUs?.ctaText ?? ""} onChange={(e) => setField("contactUs.ctaText", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>CTA Link (URL)</label>
              <input className={inputClass} value={doc.contactUs?.ctaLink ?? ""} onChange={(e) => setField("contactUs.ctaLink", e.target.value)} />
            </div>
          </div>
        </div>
        {/* Global CTA Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
              <ArrowRight size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Global CTA Module</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Left Media</h3>
              <div className="flex gap-4">
                 <label className="flex items-center gap-2 text-sm cursor-pointer">
                   <input type="radio" name="ctaMedia1Type" value="image" checked={doc.ctaSection?.media1?.type === "image" || !doc.ctaSection?.media1?.type} onChange={() => setField("ctaSection.media1.type", "image")} />
                   Image
                 </label>
                 <label className="flex items-center gap-2 text-sm cursor-pointer">
                   <input type="radio" name="ctaMedia1Type" value="video" checked={doc.ctaSection?.media1?.type === "video"} onChange={() => setField("ctaSection.media1.type", "video")} />
                   Video
                 </label>
              </div>
              <div className="flex gap-2">
                 <input className={inputClass} value={doc.ctaSection?.media1?.src ?? ""} onChange={(e) => setField("ctaSection.media1.src", e.target.value)} />
                 <button onClick={() => setUploadField("ctaSection.media1")} className="px-4 bg-gray-100 rounded-xl border hover:bg-gray-200"><Upload size={18} /></button>
              </div>
              {doc.ctaSection?.media1?.type === "video" && (
                <div className="mt-2">
                  <label className={labelClass}>Manual Thumbnail</label>
                  <div className="flex gap-2">
                    <input className={inputClass} placeholder="Thumbnail URL..." value={doc.ctaSection?.media1?.thumbnail || ""} onChange={(e) => setField("ctaSection.media1.thumbnail", e.target.value)} />
                    <button onClick={() => setUploadField("ctaSection.media1.thumbnail")} className="px-3 bg-gray-100 rounded-xl border hover:bg-gray-200"><Upload size={14} /></button>
                  </div>
                </div>
              )}
              {doc.ctaSection?.media1?.src && (
                <div className="mt-2 w-full h-32 rounded-2xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                  {doc.ctaSection?.media1?.type === "video" ? (
                    <CustomVideo key={doc.ctaSection?.media1?.src + (doc.ctaSection?.media1?.thumbnail || "")} src={doc.ctaSection?.media1?.src} poster={doc.ctaSection?.media1?.thumbnail} className="w-full h-full object-cover pointer-events-none" hideControls autoPlay={false} />
                  ) : (
                    <img src={doc.ctaSection?.media1?.src} className="w-full h-full object-cover" alt="Preview" />
                  )}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Right Media</h3>
              <div className="flex gap-4">
                 <label className="flex items-center gap-2 text-sm cursor-pointer">
                   <input type="radio" name="ctaMedia2Type" value="image" checked={doc.ctaSection?.media2?.type === "image" || !doc.ctaSection?.media2?.type} onChange={() => setField("ctaSection.media2.type", "image")} />
                   Image
                 </label>
                 <label className="flex items-center gap-2 text-sm cursor-pointer">
                   <input type="radio" name="ctaMedia2Type" value="video" checked={doc.ctaSection?.media2?.type === "video"} onChange={() => setField("ctaSection.media2.type", "video")} />
                   Video
                 </label>
              </div>
              <div className="flex gap-2">
                 <input className={inputClass} value={doc.ctaSection?.media2?.src ?? ""} onChange={(e) => setField("ctaSection.media2.src", e.target.value)} />
                 <button onClick={() => setUploadField("ctaSection.media2")} className="px-4 bg-gray-100 rounded-xl border hover:bg-gray-200"><Upload size={18} /></button>
              </div>
              {doc.ctaSection?.media2?.type === "video" && (
                <div className="mt-2">
                  <label className={labelClass}>Manual Thumbnail</label>
                  <div className="flex gap-2">
                    <input className={inputClass} placeholder="Thumbnail URL..." value={doc.ctaSection?.media2?.thumbnail || ""} onChange={(e) => setField("ctaSection.media2.thumbnail", e.target.value)} />
                    <button onClick={() => setUploadField("ctaSection.media2.thumbnail")} className="px-3 bg-gray-100 rounded-xl border hover:bg-gray-200"><Upload size={14} /></button>
                  </div>
                </div>
              )}
              {doc.ctaSection?.media2?.src && (
                <div className="mt-2 w-full h-32 rounded-2xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                  {doc.ctaSection?.media2?.type === "video" ? (
                    <CustomVideo key={doc.ctaSection?.media2?.src + (doc.ctaSection?.media2?.thumbnail || "")} src={doc.ctaSection?.media2?.src} poster={doc.ctaSection?.media2?.thumbnail} className="w-full h-full object-cover pointer-events-none" hideControls autoPlay={false} />
                  ) : (
                    <img src={doc.ctaSection?.media2?.src} className="w-full h-full object-cover" alt="Preview" />
                  )}
                </div>
              )}
            </div>

            <div className="md:col-span-2 grid grid-cols-3 gap-6 mt-4">
              <div>
                <label className={labelClass}>Heading Line 1</label>
                <input className={inputClass} value={doc.ctaSection?.headingLine1 ?? ""} onChange={(e) => setField("ctaSection.headingLine1", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Heading Line 2</label>
                <input className={inputClass} value={doc.ctaSection?.headingLine2 ?? ""} onChange={(e) => setField("ctaSection.headingLine2", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Heading Line 3</label>
                <input className={inputClass} value={doc.ctaSection?.headingLine3 ?? ""} onChange={(e) => setField("ctaSection.headingLine3", e.target.value)} />
              </div>
            </div>

            <div>
              <label className={labelClass}>CTA Text</label>
              <input className={inputClass} value={doc.ctaSection?.ctaText ?? ""} onChange={(e) => setField("ctaSection.ctaText", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>CTA Link (URL)</label>
              <input className={inputClass} value={doc.ctaSection?.ctaLink ?? ""} onChange={(e) => setField("ctaSection.ctaLink", e.target.value)} />
            </div>
          </div>
        </div>
        {/* Footer Configuration */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 border border-gray-100">
              <Layout size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Footer Configuration</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className={labelClass}>Follow Us Prefix Text</label>
              <input className={inputClass} value={doc.footer?.followUsText ?? ""} onChange={(e) => setField("footer.followUsText", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Instagram URL</label>
              <input className={inputClass} value={doc.footer?.instagram ?? ""} onChange={(e) => setField("footer.instagram", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>LinkedIn URL</label>
              <input className={inputClass} value={doc.footer?.linkedin ?? ""} onChange={(e) => setField("footer.linkedin", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Twitter / X URL</label>
              <input className={inputClass} value={doc.footer?.twitter ?? ""} onChange={(e) => setField("footer.twitter", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Facebook URL</label>
              <input className={inputClass} value={doc.footer?.facebook ?? ""} onChange={(e) => setField("footer.facebook", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>YouTube URL</label>
              <input className={inputClass} value={doc.footer?.youtube ?? ""} onChange={(e) => setField("footer.youtube", e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      {uploadField && (
        <UploadPopup
          setClose={() => setUploadField(null)}
          setUrl={(url) => { 
            if (uploadField.startsWith("globalBadges.")) {
              const idx = parseInt(uploadField.split(".")[1]);
              const newBadges = [...(doc.globalBadges || [])];
              newBadges[idx] = { ...newBadges[idx], imageSrc: url };
              setField("globalBadges", newBadges);
            } else if (uploadField.startsWith("hero.media")) {
              const parts = uploadField.split(".");
              const fieldName = parts[1]; // e.g. media1
              const idx = parseInt(parts[2]);
              const subField = parts[3] || "src";
              const newMedia = [...(doc.hero?.[fieldName] || [])];
              newMedia[idx] = { ...newMedia[idx], [subField]: url };
              setField(`hero.${fieldName}`, newMedia);
            } else if (uploadField.startsWith("hero.overlappingImages.")) {
              const [_, fieldName, idxStr] = uploadField.split(".");
              const idx = parseInt(idxStr);
              const newMedia = [...(doc.hero?.[fieldName] || [])];
              newMedia[idx] = { ...newMedia[idx], src: url };
              setField(`hero.${fieldName}`, newMedia);
            } else {
              if (uploadField.includes(".thumbnail")) {
                setField(uploadField, url);
              } else {
                setField(`${uploadField}.src`, url); 
              }
            }
            setUploadField(null); 
          }}
          label={
            uploadField.startsWith("globalBadges") || uploadField.startsWith("hero.overlappingImages") ? "Upload Image" :
            uploadField.includes(".thumbnail") ? "Upload Thumbnail" :
            uploadField.startsWith("hero.media") ? 
              (doc.hero?.[uploadField.split(".")[1]]?.[parseInt(uploadField.split(".")[2])]?.type === "video" ? "Upload Video" : "Upload Image") :
            ((uploadField.endsWith("media1") ? doc.ctaSection?.media1?.type : doc.ctaSection?.media2?.type) === "video" ? "Upload Video" : "Upload Image")
          }
          accept={
            uploadField.startsWith("globalBadges") || uploadField.startsWith("hero.overlappingImages") ? "image/*" :
            uploadField.includes(".thumbnail") ? "image/*" :
            uploadField.startsWith("hero.media") ? 
              (doc.hero?.[uploadField.split(".")[1]]?.[parseInt(uploadField.split(".")[2])]?.type === "video" ? "video/*" : "image/*") :
            ((uploadField.endsWith("media1") ? doc.ctaSection?.media1?.type : doc.ctaSection?.media2?.type) === "video" ? "video/*" : "image/*")
          }
        />
      )}
    </div>
  );
}

