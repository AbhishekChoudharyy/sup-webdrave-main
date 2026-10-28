"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, RefreshCw, ArrowLeft, Plus, Trash2, Globe, Layout, Sparkles, ShieldCheck, Upload, Film, ImageIcon, Zap } from "lucide-react";
import Link from "next/link";
import UploadPopup from "@/components/admin/UploadPopup";
import CustomVideo from "@/components/small/CustomVideo";

const EMPTY = {
  slug: "",
  name: "",
  count: "01",
  items: [""],
  status: "published",
  order: 0,
  link: "",
  seo: { metaTitle: "", metaDescription: "" },
  // Service page content
  heroHeadings: [
    {
      titleLine1: "Authentic",
      titleWithBackground: "Content",
      titleCrossWord: "That",
      titleLine2: "Performs",
    }
  ],
  titleLine1: "Authentic",
  videoSrc: "",
  videoAlt: "",
  description: "",
  callButtonText: "Schedule a call",
  callButtonLink: "",
  media1: [],
  imageLayout: "vertical",
  media2: [],
  image2Layout: "vertical",
  media3: [],
  image3Layout: "rectangle",
  media4: [],
  image4Layout: "vertical",
  imageSrc: "",
  imageAlt: "",
  image2Src: "",
  image2Alt: "",
  image3Src: "",
  image3Alt: "",
  image4Src: "",
  image4Alt: "",
  reelGridLabel: "Results",
  reelGridTitleLine1: "Why",
  reelGridTitleCrossWord: "Us?",
  reelGrid: [],
  // Page 2nd
  p2titleLine1: "UGC Is Not",
  p2titleCrossWord: "Just",
  p2titleWithBackground: "About",
  p2titleLine2: "Creators",
  // Page 3rd
  p3titleLine1: "It's A",
  p3titleCrossWord: "Whole",
  p3titleLine2: "Process",
  p3titleWithBackground: "And",
  p3titleLine3: "We've",
  p3titleCrossWord2: "Mastered",
  p3titleLine4: "It.",
  howWeWork: [],
};

export default function ServiceEditor() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const isNew = id === "new";

  const [doc, setDoc] = useState<any>(EMPTY);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [uploadField, setUploadField] = useState<string | null>(null);

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/admin/services/${id}`)
        .then((r) => r.json())
        .then((d) => {
          // Initialize heroHeadings if it doesn't exist
          if (!d.heroHeadings || d.heroHeadings.length === 0) {
            d.heroHeadings = [
              {
                titleLine1: d.titleLine1 || "Authentic",
                titleWithBackground: d.titleWithBackground || "Content",
                titleCrossWord: d.titleCrossWord || "That",
                titleLine2: d.titleLine2 || "Performs",
              },
            ];
          }
          setDoc(d);
          setLoading(false);
        });
    }
  }, [id]);

  function setField(key: string, value: any) {
    setDoc((p: any) => ({ ...p, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const res = isNew
        ? await fetch("/api/admin/services", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(doc) })
        : await fetch(`/api/admin/services/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(doc) });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Failed to save");
        return;
      }
      await fetch("/api/revalidate?tag=services", { method: "POST" });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      if (isNew) { const d = await res.json(); router.replace(`/admin/services/${d._id}`); }
    } catch { setError("Network error"); }
    finally { setSaving(false); }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] grayscale opacity-50">
      <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Initialising Editor...</p>
    </div>
  );

  const labelClass = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";
  const inputClass = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const sectionClass = "bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden";

  const MediaCarouselEditor = ({ title, field, layoutField, defaultLayout = "vertical" }: { title: string, field: string, layoutField: string, defaultLayout?: string }) => {
    const media = Array.isArray(doc[field]) ? doc[field] : (doc[field] ? [doc[field]] : []);
    return (
      <div className="space-y-4 bg-gray-50 p-6 rounded-[2rem] border border-gray-100 col-span-1 md:col-span-2">
        <div className="flex justify-between items-center border-b border-gray-200 pb-3">
          <h3 className="text-xs font-black text-black uppercase tracking-widest">{title}</h3>
          <select className="text-[10px] font-bold border-none bg-white rounded-lg px-2 py-1 focus:ring-0 shadow-sm" value={doc[layoutField] ?? defaultLayout} onChange={(e) => setField(layoutField, e.target.value)}>
            <option value="vertical">9:16 Vertical</option>
            <option value="rectangle">4:4 Rectangle</option>
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {media.map((m: any, idx: number) => (
            <div key={`${field}-${idx}`} className="p-4 bg-white border border-gray-100 rounded-2xl relative shadow-sm">
              <button type="button" onClick={() => {
                const nm = [...media]; nm.splice(idx, 1); setField(field, nm);
              }} className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center shadow-sm z-10 transition-all border border-red-100">
                <Trash2 size={14} />
              </button>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Type</label>
                  <select className={inputClass} value={m?.type ?? "image"} onChange={(e) => {
                    const nm = [...media]; nm[idx] = { ...nm[idx], type: e.target.value }; setField(field, nm);
                  }}>
                    <option value="image">Image</option>
                    <option value="video">Video</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Source URL</label>
                  <div className="flex gap-2">
                    <input className={inputClass} value={m?.src ?? ""} onChange={(e) => {
                      const nm = [...media]; nm[idx] = { ...nm[idx], src: e.target.value }; setField(field, nm);
                    }} />
                    <button type="button" onClick={() => setUploadField(`${field}.${idx}.src`)} className="shrink-0 p-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all"><Upload size={14} /></button>
                  </div>
                  {m?.type === "video" && (
                    <div className="mt-3">
                      <label className={labelClass}>Manual Thumbnail</label>
                      <div className="flex gap-2">
                        <input className={inputClass} placeholder="Thumbnail URL..." value={m?.thumbnail || ""} onChange={(e) => {
                          const nm = [...media]; nm[idx] = { ...nm[idx], thumbnail: e.target.value }; setField(field, nm);
                        }} />
                        <button type="button" onClick={() => setUploadField(`${field}.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                      </div>
                    </div>
                  )}
                  {m?.src && (
                    <div className="mt-3 w-full h-24 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                      {m?.type === "video" ? (
                        <CustomVideo key={m?.src + (m?.thumbnail || "")} src={m?.src} poster={m?.thumbnail} className="max-w-full max-h-full object-contain" hideControls autoPlay={false} />
                      ) : (
                        <img src={m?.src} className="max-w-full max-h-full object-contain" alt="Preview" />
                      )}
                    </div>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Alt Text</label>
                  <input className={inputClass} value={m?.alt ?? ""} onChange={(e) => {
                    const nm = [...media]; nm[idx] = { ...nm[idx], alt: e.target.value }; setField(field, nm);
                  }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setField(field, [...media, { src: "", alt: "", type: "image" }])} className="w-full font-Gilroy text-[10px] font-black text-black border border-dashed border-gray-300 rounded-2xl px-6 py-4 hover:bg-white hover:border-black transition-all flex justify-center items-center gap-2 uppercase tracking-widest">
          <Plus size={16} /> Add Media to Carousel
        </button>
      </div>
    );
  };

  return (
    <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-5">
          <Link href="/admin/services" className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all shadow-sm">
            <ArrowLeft size={18} strokeWidth={2.5} />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-[10px] font-black text-emerald-600 uppercase tracking-widest">Editor</span>
              {!isNew && <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">ID: {id.slice(-6)}</span>}
            </div>
            <h1 className="text-3xl font-bold text-black font-Gilroy">{isNew ? "New Intelligence" : doc.name || "Refine Service"}</h1>
          </div>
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

      {error && (
        <div className="mb-8 p-5 bg-red-50 border border-red-100 rounded-3xl text-red-600 text-sm font-bold flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          {error}
        </div>
      )}

      <div className="space-y-8">
        {/* Basic Configuration */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-black border border-primary/20">
              <Globe size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Basic Configuration</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Public Name</label>
              <input className={inputClass} placeholder="e.g. Content Strategy" value={doc.name} onChange={(e) => setField("name", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Uniform Resource Locator (Slug)</label>
              <input 
                className={inputClass} 
                placeholder="e.g. content-strategy" 
                value={doc.slug} 
                onChange={(e) => setField("slug", e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""))} 
                onBlur={() => setField("slug", (doc.slug || "").replace(/^-+|-+$/g, ""))}
              />
            </div>
            <div>
              <label className={labelClass}>Index Identity (e.g. "01")</label>
              <input className={inputClass} value={doc.count} onChange={(e) => setField("count", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Availability Status</label>
              <select className={inputClass} value={doc.status} onChange={(e) => setField("status", e.target.value)}>
                <option value="published">Published & Active</option>
                <option value="draft">Internal Draft</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Sequence Order</label>
              <input className={inputClass} type="number" value={doc.order} onChange={(e) => setField("order", Number(e.target.value))} />
            </div>
            <div>
              <label className={labelClass}>External Call to Action (Link)</label>
              <input className={inputClass} placeholder="https://..." value={doc.link} onChange={(e) => setField("link", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Feature Matrix */}
        <div className={sectionClass}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
                <Sparkles size={18} />
              </div>
              <h2 className="text-xl font-bold text-black font-Gilroy">Feature Matrix</h2>
            </div>
            <button 
              type="button" 
              onClick={() => setField("items", [...(doc.items ?? []), ""])} 
              className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-100 hover:bg-gray-50 transition-all"
            >
              <Plus size={14} strokeWidth={3} /> Add Logic
            </button>
          </div>
          <div className="space-y-3">
            {(doc.items ?? []).map((item: string, i: number) => (
              <div key={i} className="group flex gap-3">
                <div className="flex-1 relative">
                  <input
                    className={inputClass}
                    placeholder="Enter feature description..."
                    value={item}
                    onChange={(e) => {
                      const arr = [...doc.items];
                      arr[i] = e.target.value;
                      setField("items", arr);
                    }}
                  />
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-2 opacity-0 group-hover:opacity-100 transition-opacity rounded-l-2xl" />
                </div>
                <button 
                  type="button" 
                  onClick={() => setField("items", doc.items.filter((_: any, idx: number) => idx !== i))} 
                  className="w-12 h-12 rounded-2xl bg-red-50 text-red-400 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all shadow-sm"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Page Experience Designer */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
              <Layout size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Page Experience Designer</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2 p-6 bg-gray-50 rounded-3xl border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-black text-black uppercase tracking-widest">Main Headline Composition (Loop)</h3>
                <button 
                  type="button" 
                  onClick={() => setField("heroHeadings", [...(doc.heroHeadings ?? []), { titleLine1: "", titleWithBackground: "", titleCrossWord: "", titleLine2: "" }])} 
                  className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-white transition-all"
                >
                  <Plus size={12} strokeWidth={3} /> Add Logic
                </button>
              </div>

              <div className="space-y-6">
                {(doc.heroHeadings && doc.heroHeadings.length > 0 ? doc.heroHeadings : [{
                  titleLine1: doc.titleLine1 || "",
                  titleWithBackground: doc.titleWithBackground || "",
                  titleCrossWord: doc.titleCrossWord || "",
                  titleLine2: doc.titleLine2 || ""
                }]).map((heading: any, index: number) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 relative group p-4 border border-gray-200 rounded-2xl bg-white">
                    {/* Delete block button */}
                    <button 
                      type="button"
                      onClick={() => setField("heroHeadings", doc.heroHeadings.filter((_: any, idx: number) => idx !== index))}
                      className="absolute -top-3 -right-3 w-8 h-8 md:opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center shadow-sm z-10"
                    >
                      <Trash2 size={14} />
                    </button>
                    
                    <div>
                      <label className={labelClass}>Line 1</label>
                      <input 
                        className={inputClass} 
                        value={heading.titleLine1 || ""} 
                        onChange={e => {
                          const newHeadings = [...(doc.heroHeadings ?? [])];
                          newHeadings[index] = { ...newHeadings[index], titleLine1: e.target.value };
                          setField("heroHeadings", newHeadings);
                        }} 
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Highlighted</label>
                      <input 
                        className={inputClass} 
                        value={heading.titleWithBackground || ""} 
                        onChange={e => {
                          const newHeadings = [...(doc.heroHeadings ?? [])];
                          newHeadings[index] = { ...newHeadings[index], titleWithBackground: e.target.value };
                          setField("heroHeadings", newHeadings);
                        }} 
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Accent</label>
                      <input 
                        className={inputClass} 
                        value={heading.titleCrossWord || ""} 
                        onChange={e => {
                          const newHeadings = [...(doc.heroHeadings ?? [])];
                          newHeadings[index] = { ...newHeadings[index], titleCrossWord: e.target.value };
                          setField("heroHeadings", newHeadings);
                        }} 
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Line 2</label>
                      <input 
                        className={inputClass} 
                        value={heading.titleLine2 || ""} 
                        onChange={e => {
                          const newHeadings = [...(doc.heroHeadings ?? [])];
                          newHeadings[index] = { ...newHeadings[index], titleLine2: e.target.value };
                          setField("heroHeadings", newHeadings);
                        }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className={labelClass}>Narrative Description</label>
              <textarea rows={3} className={inputClass} value={doc.description} onChange={e => setField("description", e.target.value)} />
            </div>

            <div>
              <label className={labelClass}>Primary Assets</label>
              <div className="flex gap-3 items-center">
                <input className={inputClass} placeholder="Source URL (video)" value={doc.videoSrc} onChange={e => setField("videoSrc", e.target.value)} />
                <button type="button" onClick={() => setUploadField("videoSrc")} className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                  <Upload size={14} strokeWidth={2.5} />Upload
                </button>
              </div>
              <div className="mt-2 text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Format: .mp4 / .webm</div>
              {doc.videoSrc && (
                <div className="mt-2 w-24 h-16 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                  <CustomVideo src={doc.videoSrc} className="max-w-full max-h-full object-contain pointer-events-none" hideControls autoPlay={false} />
                </div>
              )}
            </div>
            <div>
              <label className={labelClass}>Accessibility Label</label>
              <input className={inputClass} placeholder="Alt text" value={doc.videoAlt} onChange={e => setField("videoAlt", e.target.value)} />
            </div>

            <div className="col-span-1 md:col-span-2 h-px bg-gray-100 my-2" />

            <div>
              <label className={labelClass}>Conversion Trigger (Text)</label>
              <input className={inputClass} value={doc.callButtonText} onChange={e => setField("callButtonText", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Trigger Path (Link)</label>
              <input className={inputClass} value={doc.callButtonLink} onChange={e => setField("callButtonLink", e.target.value)} />
            </div>
            
            <div className="col-span-1 md:col-span-2 h-px bg-gray-100 my-2" />

            <MediaCarouselEditor title="Visual Asset 01 Carousel (Left Primary)" field="media1" layoutField="imageLayout" defaultLayout="vertical" />
            <MediaCarouselEditor title="Visual Asset 02 Carousel (Right Primary)" field="media2" layoutField="image2Layout" defaultLayout="vertical" />
            <MediaCarouselEditor title="Visual Asset 03 Carousel (Left Secondary)" field="media3" layoutField="image3Layout" defaultLayout="rectangle" />
            <MediaCarouselEditor title="Visual Asset 04 Carousel (Right Secondary)" field="media4" layoutField="image4Layout" defaultLayout="vertical" />
          </div>
        </div>

        {/* Reel Grid Manager */}
        <div className={sectionClass}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                <Layout size={18} />
              </div>
              <h2 className="text-xl font-bold text-black font-Gilroy">Service Reel Grid</h2>
            </div>
            <button 
              type="button" 
              onClick={() => setField("reelGrid", [...(doc.reelGrid ?? []), { type: "image", src: "", alt: "" }])} 
              className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-100 hover:bg-gray-50 transition-all"
            >
              <Plus size={14} strokeWidth={3} /> Add Media
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <div>
              <label className={labelClass}>Section Label</label>
              <input className={inputClass} placeholder="e.g. Results" value={doc.reelGridLabel} onChange={e => setField("reelGridLabel", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Main Title</label>
              <input className={inputClass} placeholder="e.g. Why" value={doc.reelGridTitleLine1} onChange={e => setField("reelGridTitleLine1", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Accent Title (With Cross)</label>
              <input className={inputClass} placeholder="e.g. Us?" value={doc.reelGridTitleCrossWord} onChange={e => setField("reelGridTitleCrossWord", e.target.value)} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {(doc.reelGrid ?? []).map((media: any, index: number) => {
              const mediaItem = typeof media === 'string' ? { type: 'image', src: media, alt: '' } : media;
              return (
                <div key={index} className="flex gap-4 items-start translate-x-0 opacity-100 transition-all duration-300">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-50 flex items-center justify-center">
                    {mediaItem.type === 'video' ? (
                      <Film size={20} className="text-gray-300" />
                    ) : mediaItem.src ? (
                      <img src={mediaItem.src} alt={`Gallery ${index}`} className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon size={20} className="text-gray-200" />
                    )}
                  </div>
                  <div className="relative flex-grow space-y-2">
                    <div className="flex gap-2">
                      <select 
                        className={`${inputClass} w-24`}
                        value={mediaItem.type}
                        onChange={(e) => {
                          const newReelGrid = [...(doc.reelGrid ?? [])];
                          newReelGrid[index] = { ...mediaItem, type: e.target.value };
                          setField("reelGrid", newReelGrid);
                        }}
                      >
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                      <input 
                        className={inputClass} 
                        placeholder={`${mediaItem.type === 'video' ? 'Video' : 'Image'} URL #${index + 1}`} 
                        value={mediaItem.src} 
                        onChange={(e) => {
                          const newReelGrid = [...(doc.reelGrid ?? [])];
                          newReelGrid[index] = { ...mediaItem, src: e.target.value };
                          setField("reelGrid", newReelGrid);
                        }} 
                      />
                    </div>
                    <input
                      className={`${inputClass} text-xs`}
                      placeholder="Alt text (for accessibility)"
                      value={mediaItem.alt || ""}
                      onChange={(e) => {
                        const newReelGrid = [...(doc.reelGrid ?? [])];
                        newReelGrid[index] = { ...mediaItem, alt: e.target.value };
                        setField("reelGrid", newReelGrid);
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setUploadField(`reelGrid_${index}`)}
                    className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all h-[46px]"
                  >
                    <Upload size={14} strokeWidth={2.5} />
                  </button>
                  <button 
                    type="button"
                    onClick={() => setField("reelGrid", doc.reelGrid.filter((_: any, i: number) => i !== index))}
                    className="w-11 h-11 rounded-xl bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center flex-shrink-0"
                  >
                    <Zap size={16} />
                  </button>
                </div>
              );
            })}

            {(!doc.reelGrid || doc.reelGrid.length === 0) && (
              <div className="py-8 border-2 border-dashed border-gray-50 rounded-3xl flex flex-col items-center justify-center grayscale opacity-30">
                <ImageIcon size={24} className="text-gray-300 mb-2" />
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No Gallery Media Defined</p>
              </div>
            )}
          </div>
        </div>

        {uploadField && (
          <UploadPopup
            setClose={() => setUploadField(null)}
            setUrl={(url) => {
              if (uploadField.startsWith("reelGrid_")) {
                const index = Number(uploadField.split("_")[1]);
                const arr = [...(doc.reelGrid ?? [])];
                arr[index] = { ...arr[index], src: url };
                setField("reelGrid", arr);
              } else if (uploadField.includes(".")) {
                // Handle nested paths like media1.0.src
                const [field, index, sub] = uploadField.split(".");
                const arr = [...(doc[field] ?? [])];
                arr[Number(index)] = { ...arr[Number(index)], [sub]: url };
                setField(field, arr);
              } else {
                setField(uploadField, url);
              }
              setUploadField(null);
            }}
            label={(() => {
              if (uploadField === "videoSrc") return "Upload Video";
              if (uploadField.startsWith("reelGrid_")) {
                const idx = Number(uploadField.split("_")[1]);
                const item = doc.reelGrid?.[idx];
                return (typeof item === 'object' && item?.type === "video") ? "Upload Video" : "Upload Image";
              }
              if (uploadField === "imageSrc" && doc.imageType === "video") return "Upload Video";
              if (uploadField === "image2Src" && doc.image2Type === "video") return "Upload Video";
              if (uploadField === "image3Src" && doc.image3Type === "video") return "Upload Video";
              if (uploadField === "image4Src" && doc.image4Type === "video") return "Upload Video";
              return "Upload Image";
            })()}
            accept={(() => {
              if (uploadField === "videoSrc") return "video/*";
              if (uploadField.startsWith("reelGrid_")) {
                const idx = Number(uploadField.split("_")[1]);
                const item = doc.reelGrid?.[idx];
                return (typeof item === 'object' && item?.type === "video") ? "video/*" : "image/*";
              }
              if (uploadField.includes(".")) {
                const [field, index, sub] = uploadField.split(".");
                const item = doc[field]?.[Number(index)];
                return (item?.type === "video") ? "video/*" : "image/*";
              }
              if (uploadField === "imageSrc" && doc.imageType === "video") return "video/*";
              if (uploadField === "image2Src" && doc.image2Type === "video") return "video/*";
              if (uploadField === "image3Src" && doc.image3Type === "video") return "video/*";
              if (uploadField === "image4Src" && doc.image4Type === "video") return "video/*";
              return "image/*";
            })()}
          />
        )}

        {/* Phase Dimensions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className={sectionClass}>
            <h2 className="text-xl font-bold text-black font-Gilroy mb-6">Phase II Content</h2>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Headline Line 1</label>
                <input className={inputClass} value={doc.p2titleLine1} onChange={e => setField("p2titleLine1", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Accent Word</label>
                <input className={inputClass} value={doc.p2titleCrossWord} onChange={e => setField("p2titleCrossWord", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Highlighted Word</label>
                <input className={inputClass} value={doc.p2titleWithBackground} onChange={e => setField("p2titleWithBackground", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Headline Line 2</label>
                <input className={inputClass} value={doc.p2titleLine2} onChange={e => setField("p2titleLine2", e.target.value)} />
              </div>
            </div>
          </div>

          <div className={sectionClass}>
            <h2 className="text-xl font-bold text-black font-Gilroy mb-6">Phase III Content</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Line 1</label>
                  <input className={inputClass} value={doc.p3titleLine1} onChange={e => setField("p3titleLine1", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Accent 1</label>
                  <input className={inputClass} value={doc.p3titleCrossWord} onChange={e => setField("p3titleCrossWord", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Line 2</label>
                  <input className={inputClass} value={doc.p3titleLine2} onChange={e => setField("p3titleLine2", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Highlight</label>
                  <input className={inputClass} value={doc.p3titleWithBackground} onChange={e => setField("p3titleWithBackground", e.target.value)} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Line 3</label>
                <input className={inputClass} value={doc.p3titleLine3} onChange={e => setField("p3titleLine3", e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Accent 2</label>
                  <input className={inputClass} value={doc.p3titleCrossWord2} onChange={e => setField("p3titleCrossWord2", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Line 4</label>
                  <input className={inputClass} value={doc.p3titleLine4} onChange={e => setField("p3titleLine4", e.target.value)} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Process (How We Work) */}
        <div className={sectionClass}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
                <Zap size={18} />
              </div>
              <h2 className="text-xl font-bold text-black font-Gilroy">Custom Process (How We Work)</h2>
            </div>
            <button 
              type="button" 
              onClick={() => setField("howWeWork", [...(doc.howWeWork ?? []), { step: (doc.howWeWork?.length + 1).toString().padStart(2, '0'), title: "", description: "" }])} 
              className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-100 hover:bg-gray-50 transition-all"
            >
              <Plus size={14} strokeWidth={3} /> Add Step
            </button>
          </div>
          
          <div className="space-y-6">
            {(doc.howWeWork ?? []).map((step: any, idx: number) => (
              <div key={idx} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 relative group">
                <button
                  type="button"
                  onClick={() => setField("howWeWork", doc.howWeWork.filter((_: any, i: number) => i !== idx))}
                  className="absolute top-4 right-4 text-red-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="md:col-span-1">
                    <label className={labelClass}>Step # (e.g. 01)</label>
                    <input 
                      className={inputClass} 
                      value={step.step} 
                      onChange={e => {
                        const newSteps = [...doc.howWeWork];
                        newSteps[idx] = { ...newSteps[idx], step: e.target.value };
                        setField("howWeWork", newSteps);
                      }} 
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className={labelClass}>Step Title</label>
                    <input 
                      className={inputClass} 
                      placeholder="e.g. Research & Discovery"
                      value={step.title} 
                      onChange={e => {
                        const newSteps = [...doc.howWeWork];
                        newSteps[idx] = { ...newSteps[idx], title: e.target.value };
                        setField("howWeWork", newSteps);
                      }} 
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label className={labelClass}>Detailed Description</label>
                    <textarea 
                      rows={2} 
                      className={inputClass} 
                      placeholder="Describe what happens in this stage..."
                      value={step.description} 
                      onChange={e => {
                        const newSteps = [...doc.howWeWork];
                        newSteps[idx] = { ...newSteps[idx], description: e.target.value };
                        setField("howWeWork", newSteps);
                      }} 
                    />
                  </div>
                </div>
              </div>
            ))}
            
            {(!doc.howWeWork || doc.howWeWork.length === 0) && (
              <div className="py-12 border-2 border-dashed border-gray-100 rounded-[2.5rem] flex flex-col items-center justify-center text-center px-6">
                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-4">
                  <Zap size={32} />
                </div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Generic Process Active</p>
                <p className="text-xs text-muted-foreground font-medium max-w-[280px]">No custom steps defined. This service will use the global "How We Work" configuration.</p>
              </div>
            )}
          </div>
        </div>

        {/* Intelligence Schema (SEO) */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <ShieldCheck size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Intelligence Schema (SEO)</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className={labelClass}>Meta Context Title</label>
              <input className={inputClass} placeholder="Best for search results..." value={doc.seo?.metaTitle ?? ""} onChange={(e) => setField("seo", { ...doc.seo, metaTitle: e.target.value })} />
            </div>
            <div>
              <label className={labelClass}>Meta Context Description</label>
              <textarea rows={3} className={inputClass} placeholder="Summarise the service essence..." value={doc.seo?.metaDescription ?? ""} onChange={(e) => setField("seo", { ...doc.seo, metaDescription: e.target.value })} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
