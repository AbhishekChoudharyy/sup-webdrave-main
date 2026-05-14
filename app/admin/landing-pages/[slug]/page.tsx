"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, RefreshCw, ArrowLeft, Plus, Trash2, Globe, Layout, Sparkles, ShieldCheck, Upload, Film, ImageIcon, Zap, Star, BarChart3, BookOpen, Mail } from "lucide-react";
import Link from "next/link";
import UploadPopup from "@/components/admin/UploadPopup";
import CustomVideo from "@/components/small/CustomVideo";

export default function LandingPageEditor() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [doc, setDoc] = useState<any>(null);
  const [caseStudiesList, setCaseStudiesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [uploadField, setUploadField] = useState<string | null>(null);

  useEffect(() => {
    // Fetch page data
    fetch(`/api/admin/landing-pages/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        setDoc(data);
        setLoading(false);
      });

    // Fetch case studies for selection
    fetch("/api/admin/case-studies")
      .then((r) => r.json())
      .then((data) => setCaseStudiesList(data));
  }, [slug]);

  function setField(path: string, value: any) {
    setDoc((prev: any) => {
      const next = JSON.parse(JSON.stringify(prev || {}));
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!obj[key]) {
          obj[key] = !isNaN(Number(keys[i + 1])) ? [] : {};
        }
        obj = obj[key];
      }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/landing-pages/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(doc),
      });
      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to save changes");
      }
      
      await fetch("/api/revalidate?tag=landing-pages", { method: "POST" });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err: any) {
      console.error("Save error:", err);
      setError(err.message || "Failed to save changes");
      alert("Error: " + (err.message || "Failed to save changes"));
    } finally {
      setSaving(false);
    }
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

  return (
    <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
       {/* Header */}
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-5">
          <Link href="/admin/landing-pages" className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all shadow-sm">
            <ArrowLeft size={18} strokeWidth={2.5} />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded-md bg-black text-white text-[10px] font-black uppercase tracking-widest">{slug}</span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Landing Page Editor</span>
            </div>
            <h1 className="text-3xl font-bold text-black font-Gilroy">Update Content</h1>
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
        {/* Hero Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-black border border-primary/20">
              <Sparkles size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Hero Module</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Hero Title Line 1</label>
              <input className={inputClass} value={doc.hero?.titleLine1 ?? ""} onChange={(e) => setField("hero.titleLine1", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Crossed Out Word</label>
              <input className={inputClass} value={doc.hero?.titleCrossWord ?? ""} onChange={(e) => setField("hero.titleCrossWord", e.target.value)} />
            </div>
            <div className="md:col-span-2">
               <label className={labelClass}>Title Line 2 Parts (Comma Separated)</label>
               <input 
                 className={inputClass} 
                 value={doc.hero?.titleLine2Parts?.join(", ") ?? ""} 
                 onChange={(e) => setField("hero.titleLine2Parts", e.target.value.split(",").map(s => s.trim()))} 
                 placeholder="e.g. Brands, Growth, Success"
               />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Hero Subtitle</label>
              <textarea rows={3} className={inputClass} value={doc.hero?.subtitle ?? ""} onChange={(e) => setField("hero.subtitle", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>CTA Button Text</label>
              <input className={inputClass} value={doc.hero?.ctaText ?? ""} onChange={(e) => setField("hero.ctaText", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Secondary CTA Text</label>
              <input className={inputClass} value={doc.hero?.secondaryCtaText ?? ""} onChange={(e) => setField("hero.secondaryCtaText", e.target.value)} />
            </div>
             <div>
              <label className={labelClass}>Global Badge Text</label>
              <input className={inputClass} value={doc.hero?.globalBadgeText ?? ""} onChange={(e) => setField("hero.globalBadgeText", e.target.value)} />
            </div>
          </div>

          <div className="mt-10 pt-10 border-t border-gray-100 space-y-12">
            {/* Media 1-4 (Carousels) */}
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-sm font-black text-black uppercase tracking-widest">Media Slot 0{num} (Carousel)</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Add images or videos to this position</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <select 
                      className="px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none focus:border-black"
                      value={doc.hero?.[`media${num}Mode`] || "vertical"}
                      onChange={(e) => setField(`hero.media${num}Mode`, e.target.value)}
                    >
                      <option value="vertical">Vertical Box</option>
                      <option value="square">Square Box</option>
                    </select>
                    <button 
                      onClick={() => setField(`hero.media${num}`, [...(doc.hero?.[`media${num}`] || []), { type: "image", src: "", alt: "" }])}
                      className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-black hover:text-white transition-all shadow-sm"
                    >
                      <Plus size={14} /> Add Media
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(doc.hero?.[`media${num}`] || []).map((m: any, idx: number) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 relative group">
                       <button onClick={() => {
                        const newList = doc.hero[`media${num}`].filter((_: any, i: number) => i !== idx);
                        setField(`hero.media${num}`, newList);
                      }} className="absolute top-3 right-3 text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                      <div className="space-y-4">
                        <div>
                          <label className={labelClass}>Media Type</label>
                          <select className={inputClass} value={m.type} onChange={(e) => {
                            const newList = [...doc.hero[`media${num}`]];
                            newList[idx] = { ...newList[idx], type: e.target.value };
                            setField(`hero.media${num}`, newList);
                          }}>
                            <option value="image">Image</option>
                            <option value="video">Video</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Source URL</label>
                          <div className="flex gap-2">
                             <input className={inputClass} value={m.src} onChange={(e) => {
                               const newList = [...doc.hero[`media${num}`]];
                               newList[idx] = { ...newList[idx], src: e.target.value };
                               setField(`hero.media${num}`, newList);
                             }} />
                             <button type="button" onClick={() => setUploadField(`hero.media${num}.${idx}.src`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                          </div>
                        </div>
                        {m.type === "video" && (
                          <div>
                            <label className={labelClass}>Thumbnail / Poster URL (Manual)</label>
                            <div className="flex gap-2">
                               <input className={inputClass} placeholder="Enter thumbnail URL..." value={m.thumbnail || ""} onChange={(e) => {
                                 const newList = [...doc.hero[`media${num}`]];
                                 newList[idx] = { ...newList[idx], thumbnail: e.target.value };
                                 setField(`hero.media${num}`, newList);
                               }} />
                               <button type="button" onClick={() => setUploadField(`hero.media${num}.${idx}.thumbnail`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all shrink-0"><Upload size={14} /></button>
                            </div>
                          </div>
                        )}
                        {m.src && (
                          <div className="h-24 w-full rounded-xl overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center">
                             {m.type === "video" ? (
                              <CustomVideo key={m.src + m.thumbnail} src={m.src} poster={m.thumbnail} className="max-h-full max-w-full pointer-events-none" hideControls autoPlay={false} />
                            ) : (
                              <img src={m.src} className="max-h-full max-w-full object-contain" alt="Preview" />
                             )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {(doc.hero?.[`media${num}`]?.length || 0) === 0 && (
                    <div className="md:col-span-2 py-10 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center grayscale opacity-40">
                       <ImageIcon size={24} className="text-gray-300 mb-2" />
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No Media Defined for Slot 0{num}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Us Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <BarChart3 size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Why Us Section</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div>
              <label className={labelClass}>Section Label</label>
              <input className={inputClass} value={doc.whyUs?.label ?? ""} onChange={(e) => setField("whyUs.label", e.target.value)} placeholder="e.g. Results" />
            </div>
            <div>
              <label className={labelClass}>Section Heading</label>
              <input className={inputClass} value={doc.whyUs?.heading ?? ""} onChange={(e) => setField("whyUs.heading", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Section Subtext</label>
              <textarea rows={2} className={inputClass} value={doc.whyUs?.subtext ?? ""} onChange={(e) => setField("whyUs.subtext", e.target.value)} />
            </div>
          </div>

          <div className="mb-10">
            <label className={labelClass}>Bento Box Icon Image (1:1)</label>
            <div className="flex gap-2">
              <input className={inputClass} value={doc.whyUs?.image ?? ""} onChange={(e) => setField("whyUs.image", e.target.value)} placeholder="/images/landing/stat-icon.png" />
              <button onClick={() => setUploadField("whyUs.image")} className="px-4 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all"><Upload size={18} /></button>
            </div>
            {doc.whyUs?.image && (
              <div className="mt-4 h-32 w-32 rounded-2xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center p-4">
                <img src={doc.whyUs.image} className="w-full h-full object-contain" alt="Preview" />
              </div>
            )}
          </div>

          <div className="space-y-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-[10px] font-black text-black uppercase tracking-widest">Performance Statistics</h3>
              <button onClick={() => setField("whyUs.stats", [...(doc.whyUs?.stats || []), { value: "", label: "" }])} className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition-all">
                <Plus size={12} /> Add Stat
              </button>
            </div>
            {doc.whyUs?.stats?.map((stat: any, idx: number) => (
              <div key={idx} className="flex gap-4 items-center bg-white p-4 rounded-2xl border border-gray-100 group">
                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Value (e.g. 1B+)</label>
                    <input className={inputClass} value={stat.value} onChange={(e) => {
                      const newStats = [...doc.whyUs.stats];
                      newStats[idx].value = e.target.value;
                      setField("whyUs.stats", newStats);
                    }} />
                  </div>
                  <div>
                    <label className={labelClass}>Label (e.g. Views Achieved)</label>
                    <input className={inputClass} value={stat.label} onChange={(e) => {
                      const newStats = [...doc.whyUs.stats];
                      newStats[idx].label = e.target.value;
                      setField("whyUs.stats", newStats);
                    }} />
                  </div>
                </div>
                <button onClick={() => {
                  const newStats = doc.whyUs.stats.filter((_: any, i: number) => i !== idx);
                  setField("whyUs.stats", newStats);
                }} className="text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <BookOpen size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Case Studies Selection</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className={labelClass}>Section Label</label>
              <input className={inputClass} value={doc.caseStudies?.label ?? ""} onChange={(e) => setField("caseStudies.label", e.target.value)} placeholder="e.g. Success Stories" />
            </div>
            <div>
              <label className={labelClass}>Section Heading</label>
              <input className={inputClass} value={doc.caseStudies?.heading ?? ""} onChange={(e) => setField("caseStudies.heading", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Section Subtext</label>
              <textarea rows={2} className={inputClass} value={doc.caseStudies?.subtext ?? ""} onChange={(e) => setField("caseStudies.subtext", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Section CTA Button Text</label>
              <input className={inputClass} value={doc.caseStudies?.ctaText ?? ""} onChange={(e) => setField("caseStudies.ctaText", e.target.value)} placeholder="Check More Case Studies" />
            </div>
          </div>

          <div className="space-y-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-[10px] font-black text-black uppercase tracking-widest">Manual Case Study Cards</h3>
              <button onClick={() => setField("caseStudies.customCaseStudies", [...(doc.caseStudies?.customCaseStudies || []), { brandName: "", description: "", category: "", imageSrc: "", link: "/case-studies", results: [{ label: "", value: "" }, { label: "", value: "" }] }])} className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition-all">
                <Plus size={12} /> Add Card
              </button>
            </div>
            {doc.caseStudies?.customCaseStudies?.map((cs: any, idx: number) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 group relative space-y-4">
                <button onClick={() => {
                  const newList = doc.caseStudies.customCaseStudies.filter((_: any, i: number) => i !== idx);
                  setField("caseStudies.customCaseStudies", newList);
                }} className="absolute top-4 right-4 text-red-400 hover:text-red-600">
                  <Trash2 size={18} />
                </button>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Brand Name</label>
                    <input className={inputClass} value={cs.brandName} onChange={(e) => {
                      const newList = [...doc.caseStudies.customCaseStudies];
                      newList[idx].brandName = e.target.value;
                      setField("caseStudies.customCaseStudies", newList);
                    }} />
                  </div>
                  <div>
                    <label className={labelClass}>Project Category</label>
                    <input className={inputClass} value={cs.category} placeholder="e.g. Meta Ads • SMM" onChange={(e) => {
                      const newList = [...doc.caseStudies.customCaseStudies];
                      newList[idx].category = e.target.value;
                      setField("caseStudies.customCaseStudies", newList);
                    }} />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Short Description</label>
                  <textarea rows={2} className={inputClass} value={cs.description} onChange={(e) => {
                    const newList = [...doc.caseStudies.customCaseStudies];
                    newList[idx].description = e.target.value;
                    setField("caseStudies.customCaseStudies", newList);
                  }} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Image URL</label>
                    <div className="flex gap-2">
                       <input className={inputClass} value={cs.imageSrc} onChange={(e) => {
                         const newList = [...doc.caseStudies.customCaseStudies];
                         newList[idx].imageSrc = e.target.value;
                         setField("caseStudies.customCaseStudies", newList);
                       }} />
                       <button onClick={() => setUploadField(`caseStudies.customCaseStudies.${idx}.imageSrc`)} className="px-3 bg-gray-50 rounded-xl border hover:bg-black hover:text-white transition-all"><Upload size={14} /></button>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Redirection Link</label>
                    <input className={inputClass} value={cs.link || "/case-studies"} onChange={(e) => {
                      const newList = [...doc.caseStudies.customCaseStudies];
                      newList[idx].link = e.target.value;
                      setField("caseStudies.customCaseStudies", newList);
                    }} />
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <label className={labelClass}>Key Results (2 slots)</label>
                    <div className="grid grid-cols-2 gap-4">
                        {(cs.results || [{ label: "", value: "" }, { label: "", value: "" }]).map((res: any, ridx: number) => (
                           <div key={ridx} className="flex gap-2">
                              <input className={inputClass} placeholder="Value" value={res.value} onChange={(e) => {
                                 const newList = [...doc.caseStudies.customCaseStudies];
                                 if(!newList[idx].results) newList[idx].results = [{}, {}];
                                 newList[idx].results[ridx].value = e.target.value;
                                 setField("caseStudies.customCaseStudies", newList);
                              }} />
                              <input className={inputClass} placeholder="Label" value={res.label} onChange={(e) => {
                                 const newList = [...doc.caseStudies.customCaseStudies];
                                 if(!newList[idx].results) newList[idx].results = [{}, {}];
                                 newList[idx].results[ridx].label = e.target.value;
                                 setField("caseStudies.customCaseStudies", newList);
                              }} />
                           </div>
                        ))}
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Carousel Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
              <Film size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Video Carousel (Reel)</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div>
              <label className={labelClass}>Section Label</label>
              <input className={inputClass} value={doc.videoReel?.label ?? ""} onChange={(e) => setField("videoReel.label", e.target.value)} placeholder="e.g. Showcase" />
            </div>
            <div>
              <label className={labelClass}>Section Heading</label>
              <input className={inputClass} value={doc.videoReel?.heading ?? ""} onChange={(e) => setField("videoReel.heading", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Section Subtext</label>
              <textarea rows={2} className={inputClass} value={doc.videoReel?.subtext ?? ""} onChange={(e) => setField("videoReel.subtext", e.target.value)} />
            </div>
          </div>

          <div className="space-y-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-[10px] font-black text-black uppercase tracking-widest">Reel Media Items</h3>
              <button onClick={() => setField("videoReel.media", [...(doc.videoReel?.media || []), { type: "video", src: "" }])} className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition-all">
                <Plus size={12} /> Add Video/Image
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {doc.videoReel?.media?.map((m: any, idx: number) => (
                <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 group relative flex flex-col gap-3">
                  <button onClick={() => {
                    const newList = doc.videoReel.media.filter((_: any, i: number) => i !== idx);
                    setField("videoReel.media", newList);
                  }} className="absolute top-2 right-2 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={16} />
                  </button>
                  
                  <div className="aspect-[9/16] rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden relative">
                    {m.src ? (
                      m.type === "video" ? (
                        <CustomVideo key={m.src + m.thumbnail} src={m.src} poster={m.thumbnail} className="w-full h-full object-cover pointer-events-none" hideControls autoPlay={false} />
                      ) : (
                        <img src={m.src} className="w-full h-full object-cover" alt="Preview" />
                      )
                    ) : (
                      <div className="text-gray-300 flex flex-col items-center gap-2">
                        {m.type === "video" ? <Film size={24} /> : <ImageIcon size={24} />}
                        <span className="text-[10px] font-bold uppercase tracking-widest">No Media</span>
                      </div>
                    )}
                    <button onClick={() => setUploadField(`videoReel.media.${idx}.src`)} className="absolute bottom-2 right-2 p-2 bg-white/80 backdrop-blur-md rounded-lg shadow-sm border hover:bg-black hover:text-white transition-all">
                      <Upload size={14} />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <select className="w-full text-[10px] font-bold px-2 py-1.5 rounded-lg bg-gray-50 border outline-none" value={m.type} onChange={(e) => {
                      const newList = [...doc.videoReel.media];
                      newList[idx] = { ...newList[idx], type: e.target.value };
                      setField("videoReel.media", newList);
                    }}>
                      <option value="video">Video</option>
                      <option value="image">Image</option>
                    </select>
                    <input className="w-full text-[10px] px-2 py-1.5 rounded-lg bg-gray-50 border outline-none truncate" placeholder="Media URL" value={m.src} onChange={(e) => {
                      const newList = [...doc.videoReel.media];
                      newList[idx] = { ...newList[idx], src: e.target.value };
                      setField("videoReel.media", newList);
                    }} />
                    {m.type === "video" && (
                      <div className="flex gap-2">
                        <input className="w-full text-[10px] px-2 py-1.5 rounded-lg bg-gray-50 border outline-none truncate" placeholder="Thumbnail URL" value={m.thumbnail || ""} onChange={(e) => {
                          const newList = [...doc.videoReel.media];
                          newList[idx] = { ...newList[idx], thumbnail: e.target.value };
                          setField("videoReel.media", newList);
                        }} />
                        <button onClick={() => setUploadField(`videoReel.media.${idx}.thumbnail`)} className="px-2 bg-gray-50 rounded-lg border hover:bg-black hover:text-white transition-all"><Upload size={12} /></button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 border border-yellow-100">
              <Star size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Testimonials Heading</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Section Label</label>
              <input className={inputClass} value={doc.testimonials?.label ?? ""} onChange={(e) => setField("testimonials.label", e.target.value)} placeholder="e.g. Client Voices" />
            </div>
            <div>
              <label className={labelClass}>Section Heading</label>
              <input className={inputClass} value={doc.testimonials?.heading ?? ""} onChange={(e) => setField("testimonials.heading", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Section Subtext</label>
              <textarea rows={2} className={inputClass} value={doc.testimonials?.subtext ?? ""} onChange={(e) => setField("testimonials.subtext", e.target.value)} />
            </div>
          </div>
        </div>

        {/* BrandKit Specific Includes */}
        {slug === "brandkit" && (
           <div className={sectionClass}>
           <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
               <Sparkles size={18} />
             </div>
             <h2 className="text-xl font-bold text-black font-Gilroy">What You Get Inside</h2>
           </div>
           
           <div className="space-y-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
             <div className="flex justify-between items-center mb-2">
               <h3 className="text-[10px] font-black text-black uppercase tracking-widest">Included Features</h3>
               <button onClick={() => setField("brandKitIncludes", [...(doc.brandKitIncludes || []), { title: "", description: "" }])} className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition-all">
                 <Plus size={12} /> Add Item
               </button>
             </div>
             {doc.brandKitIncludes?.map((item: any, idx: number) => (
               <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 group relative">
                 <button onClick={() => {
                   const newList = doc.brandKitIncludes.filter((_: any, i: number) => i !== idx);
                   setField("brandKitIncludes", newList);
                 }} className="absolute top-4 right-4 text-red-400 hover:text-red-600">
                   <Trash2 size={18} />
                 </button>
                 <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Title</label>
                        <input className={inputClass} value={item.title} onChange={(e) => {
                          const newList = [...doc.brandKitIncludes];
                          newList[idx].title = e.target.value;
                          setField("brandKitIncludes", newList);
                        }} />
                      </div>
                      <div>
                        <label className={labelClass}>Category (Badge)</label>
                        <input className={inputClass} value={item.category || ""} placeholder="e.g. Identity" onChange={(e) => {
                          const newList = [...doc.brandKitIncludes];
                          newList[idx].category = e.target.value;
                          setField("brandKitIncludes", newList);
                        }} />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Description</label>
                      <textarea rows={2} className={inputClass} value={item.description} onChange={(e) => {
                        const newList = [...doc.brandKitIncludes];
                        newList[idx].description = e.target.value;
                        setField("brandKitIncludes", newList);
                      }} />
                    </div>
                  </div>
               </div>
             ))}
           </div>
         </div>
        )}

        {/* Contact Form Messaging */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
              <Mail size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Contact Experience</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Form Heading</label>
              <input className={inputClass} value={doc.contactForm?.heading ?? ""} onChange={(e) => setField("contactForm.heading", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Form Subtext</label>
              <input className={inputClass} value={doc.contactForm?.subtext ?? ""} onChange={(e) => setField("contactForm.subtext", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Form Button Text</label>
              <input className={inputClass} value={doc.contactForm?.buttonText ?? ""} onChange={(e) => setField("contactForm.buttonText", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Calendly Booking Link</label>
              <input className={inputClass} value={doc.contactForm?.calendlyLink ?? ""} placeholder="https://calendly.com/..." onChange={(e) => setField("contactForm.calendlyLink", e.target.value)} />
            </div>
          </div>
        </div>

        {/* SEO */}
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
      </div>

       {uploadField && (
          <UploadPopup
            setClose={() => setUploadField(null)}
            setUrl={(url) => {
              setField(uploadField, url);
              setUploadField(null);
            }}
            label="Upload Asset"
          />
        )}
    </div>
  );
}
