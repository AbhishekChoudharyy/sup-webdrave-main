"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, RefreshCw, ArrowLeft, Info, BarChart3, ShieldCheck, Sparkles, Image as ImageIcon, Zap, Upload, Film } from "lucide-react";
import Link from "next/link";
import UploadPopup from "@/components/admin/UploadPopup";

const EMPTY = {
  slug: "",
  title: "",
  brandName: "",
  serviceName: "",
  description: "",
  imageSrc: "",
  mediaType: "image",
  thumbnail: "",
  logoSrc: "",
  imageCaption: "",
  card1: "",
  card1Number: "",
  card2: "",
  card2Number: "",
  status: "published",
  order: 0,
  showOnHomepage: true,
  link: "",
  seo: { metaTitle: "", metaDescription: "" },
  brandtype: "Jewellery Brand",
  card3: "",
  card3Number: "",
  card4: "",
  card4Number: "",
  category: "Products Based",
  images: [],
  aboutBrand: "",
  campaignObjective: "",
  whatWeDid: "",
  results: "",
  resultscard1: "",
  resultscard1Number: "",
  resultscard2: "",
  resultscard2Number: "",
};

export default function CaseStudyEditor() {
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
    if (!isNew) fetch(`/api/admin/case-studies/${id}`).then((r) => r.json()).then((d) => { setDoc(d); setLoading(false); });
  }, [id]);

  function field(key: string) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setDoc((p: any) => ({ ...p, [key]: e.target.value }));
  }

  async function handleSave() {
    setSaving(true); setError("");
    try {
      const res = isNew
        ? await fetch("/api/admin/case-studies", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(doc) })
        : await fetch(`/api/admin/case-studies/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(doc) });
      if (!res.ok) { setError((await res.json()).error || "Failed"); return; }
      await fetch("/api/revalidate?tag=case-studies", { method: "POST" });
      setSaved(true); setTimeout(() => setSaved(false), 2500);
      if (isNew) { const d = await res.json(); router.replace(`/admin/case-studies/${d._id}`); }
    } catch { setError("Network error"); }
    finally { setSaving(false); }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] grayscale opacity-50 font-Inter">
      <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
      <p className="text-sm font-black text-gray-400 uppercase tracking-widest">Hydrating Case Blueprint...</p>
    </div>
  );

  const L = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";
  const I = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const S = "bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden";

  return (
    <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-5">
          <Link 
            href="/admin/case-studies" 
            className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all shadow-sm"
          >
            <ArrowLeft size={18} strokeWidth={2.5} />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="px-2 py-0.5 rounded-md bg-emerald-50 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                Impact Asset
              </div>
            </div>
            <h1 className="text-3xl font-bold text-black font-Gilroy">
              {isNew ? "Create Blueprint" : `Refine: ${doc.brandName}`}
            </h1>
          </div>
        </div>
        <button 
          onClick={handleSave} 
          disabled={saving} 
          className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
          <span>{saved ? "Synchronized!" : saving ? "Processing..." : isNew ? "Index Blueprint" : "Commit Changes"}</span>
        </button>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold uppercase tracking-widest flex items-center gap-3 animate-shake">
          <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          {error}
        </div>
      )}

      <div className="space-y-8">
        {/* Core Narrative */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-black border border-primary/20">
              <Info size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Core Narrative</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={L}>Identity (Brand Name)</label>
              <input className={I} placeholder="e.g. Nike Global" value={doc.brandName} onChange={field("brandName")} />
            </div>
            <div>
              <label className={L}>System Path (Slug)</label>
              <input 
                className={I} 
                placeholder="e.g. nike-global-strategy" 
                value={doc.slug} 
                onChange={(e) => setDoc((p: any) => ({ ...p, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") }))} 
                onBlur={() => setDoc((p: any) => ({ ...p, slug: (p.slug || "").replace(/^-+|-+$/g, "") }))}
              />
            </div>
            <div>
              <label className={L}>Title</label>
              <input className={I} placeholder="e.g. Growth Campaign" value={doc.title} onChange={field("title")} />
            </div>
            <div>
              <label className={L}>Brand Type</label>
              <input className={I} placeholder="e.g. Jewellery Brand" value={doc.brandtype} onChange={field("brandtype")} />
            </div>
            <div>
              <label className={L}>Service Alignment</label>
              <input className={I} placeholder="e.g. Strategic Branding" value={doc.serviceName} onChange={field("serviceName")} />
            </div>
            <div>
              <label className={L}>Order</label>
              <input className={I} type="number" placeholder="0" value={doc.order} onChange={field("order")} />
            </div>
            <div>
              <label className={L}>Publication Status</label>
              <select className={I} value={doc.status} onChange={field("status")}> 
                <option value="published">Production (Visible)</option>
                <option value="draft">Ghost (Staging)</option>
              </select>
            </div>
            <div>
              <label className={L}>Visibility Context</label>
              <div 
                onClick={() => setDoc((p: any) => ({ ...p, showOnHomepage: p.showOnHomepage === false ? true : false }))}
                className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl border transition-all cursor-pointer ${doc.showOnHomepage !== false ? 'bg-emerald-50/50 border-emerald-100' : 'bg-gray-50 border-gray-100'}`}
              >
                <div className={`w-10 h-5 rounded-full relative transition-all ${doc.showOnHomepage !== false ? 'bg-emerald-500' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${doc.showOnHomepage !== false ? 'right-1' : 'left-1'}`} />
                </div>
                <span className="text-sm font-semibold text-black">Feature on Homepage</span>
              </div>
            </div>
            <div>
              <label className={L}>Category (Filtering)</label>
              <select className={I} value={doc.category} onChange={field("category")}>
                <option value="Products Based">Products Based</option>
                <option value="Food & Beverages">Food & Beverages</option>
                <option value="Electronics & Hardware">Electronics & Hardware</option>
                <option value="Jewellery">Jewellery</option>
                <option value="Clothing">Clothing</option>
                <option value="Playarea">Playarea</option>
                <option value="Gaming Apps/Communities">Gaming Apps/Communities</option>
                <option value="Travel & Tourism">Travel & Tourism</option>
                <option value="Interior & Real Estate">Interior & Real Estate</option>
                <option value="Fintech">Fintech</option>
                <option value="Miscellaneous">Miscellaneous</option>
              </select>
            </div>
            <div>
              <label className={L}>Link</label>
              <input className={I} placeholder="e.g. /case-studies/brand" value={doc.link} onChange={field("link")} />
            </div>
            <div className="md:col-span-2">
              <label className={L}>Impact Statement (Description)</label>
              <textarea rows={4} className={I} placeholder="Describe the problem, process and outcome..." value={doc.description} onChange={field("description")} />
            </div>
            {/* Hero Media (Key Visual) */}
            <div className="md:col-span-2 space-y-6 pt-6 border-t border-gray-100">
              <div>
                <label className={L}>Media Type (Main Card)</label>
                <select className={I} value={doc.mediaType} onChange={field("mediaType")}>
                  <option value="image">Image Only</option>
                  <option value="video">Video Reel</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className={L}>{doc.mediaType === "video" ? "Video Source URL" : "Image URL"}</label>
                <div className="flex gap-4 items-start">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-50 flex items-center justify-center">
                    {doc.imageSrc ? (
                      doc.mediaType === "video" ? <Film size={24} className="text-gray-300" /> : <img src={doc.imageSrc} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon size={24} className="text-gray-200" />
                    )}
                  </div>
                  <div className="relative flex-grow">
                    <input className={I} placeholder={`Enter ${doc.mediaType} URL...`} value={doc.imageSrc} onChange={field("imageSrc")} />
                  </div>
                  <button type="button" onClick={() => setUploadField("imageSrc")} className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all h-[46px]">
                    <Upload size={14} />
                  </button>
                </div>
              </div>

              {doc.mediaType === "video" && (
                <div className="space-y-4">
                  <label className={L}>Manual Thumbnail (Poster URL)</label>
                  <div className="flex gap-4 items-start">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-50 flex items-center justify-center">
                      {doc.thumbnail ? (
                        <img src={doc.thumbnail} alt="Poster Preview" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon size={24} className="text-gray-200" />
                      )}
                    </div>
                    <div className="relative flex-grow">
                      <input className={I} placeholder="Enter thumbnail URL..." value={doc.thumbnail} onChange={field("thumbnail")} />
                    </div>
                    <button type="button" onClick={() => setUploadField("thumbnail")} className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all h-[46px]">
                      <Upload size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <label className={L}>Image Caption (Hero)</label>
              <input className={I} placeholder="e.g. Hero Image Caption" value={doc.imageCaption} onChange={field("imageCaption")} />
            </div>

            {/* Brand Logo */}
            <div className="md:col-span-2 space-y-4">
              <label className={L}>Brand Logo (Transparent PNG recommended)</label>
              <div className="flex gap-4 items-start">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-50 hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  {doc.logoSrc ? (
                    <img src={doc.logoSrc} alt="Logo Preview" className="w-full h-full object-contain p-2" />
                  ) : (
                    <ImageIcon size={24} className="text-gray-200" />
                  )}
                </div>
                <div className="relative flex-grow">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input className={`${I} pl-12`} placeholder="/assets/portfolio/logo-01.png" value={doc.logoSrc} onChange={field("logoSrc")} />
                </div>
                <button
                  type="button"
                  onClick={() => setUploadField("logoSrc")}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"
                >
                  <Upload size={14} strokeWidth={2.5} />
                  Upload
                </button>
              </div>
            </div>

            {/* Gallery Images */}
            <div className="md:col-span-2 space-y-6 pt-4 border-t border-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <label className={L}>Gallery Media (For Detail Swiper)</label>
                  <p className="text-[10px] text-gray-400 -mt-1 font-medium italic">Support images and videos. These appear in the Hero and What We Did sliders</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => setDoc((p: any) => ({ ...p, images: [...(p.images || []), { type: "image", src: "", alt: "" }] }))}
                    className="px-3 py-1.5 rounded-xl bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center gap-2"
                  >
                    <ImageIcon size={12} />
                    Add Image
                  </button>
                  <button 
                    type="button"
                    onClick={() => setDoc((p: any) => ({ ...p, images: [...(p.images || []), { type: "video", src: "", alt: "" }] }))}
                    className="px-3 py-1.5 rounded-xl bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center gap-2"
                  >
                    <Film size={12} />
                    Add Video
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {(doc.images || []).map((media: any, index: number) => {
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
                            className={`${I} w-24`}
                            value={mediaItem.type}
                            onChange={(e) => {
                              const newImages = [...doc.images];
                              newImages[index] = { ...mediaItem, type: e.target.value };
                              setDoc((p: any) => ({ ...p, images: newImages }));
                            }}
                          >
                            <option value="image">Image</option>
                            <option value="video">Video</option>
                          </select>
                          <input 
                            className={I} 
                            placeholder={`${mediaItem.type === 'video' ? 'Video' : 'Image'} URL #${index + 1}`} 
                            value={mediaItem.src} 
                            onChange={(e) => {
                              const newImages = [...doc.images];
                              newImages[index] = { ...mediaItem, src: e.target.value };
                              setDoc((p: any) => ({ ...p, images: newImages }));
                            }} 
                          />
                        </div>
                        <input
                          className={`${I} text-xs`}
                          placeholder="Alt text (for accessibility)"
                          value={mediaItem.alt || ""}
                          onChange={(e) => {
                            const newImages = [...doc.images];
                            newImages[index] = { ...mediaItem, alt: e.target.value };
                            setDoc((p: any) => ({ ...p, images: newImages }));
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setUploadField(`gallery_${index}`)}
                        className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all h-[46px]"
                      >
                        <Upload size={14} strokeWidth={2.5} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setDoc((p: any) => ({ ...p, images: doc.images.filter((_: any, i: number) => i !== index) }))}
                        className="w-11 h-11 rounded-xl bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center flex-shrink-0"
                      >
                        <Zap size={16} />
                      </button>
                    </div>
                  );
                })}

                {(!doc.images || doc.images.length === 0) && (
                  <div className="py-8 border-2 border-dashed border-gray-50 rounded-3xl flex flex-col items-center justify-center grayscale opacity-30">
                    <ImageIcon size={24} className="text-gray-300 mb-2" />
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No Gallery Media Defined</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Metric Matrix */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
              <BarChart3 size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Metric Matrix</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-amber-500" />
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter">Primary Indicator</span>
              </div>
              <label className={L}>Indicator A Label</label>
              <input className={I} placeholder="e.g. Total Growth" value={doc.card1} onChange={field("card1")} />
              <label className={L}>Indicator A Magnitude</label>
              <input className={I} placeholder="e.g. 240%" value={doc.card1Number} onChange={field("card1Number")} />
            </div>
            <div className="space-y-4">
               <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-amber-500" />
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter">Secondary Indicator</span>
              </div>
              <label className={L}>Indicator B Label</label>
              <input className={I} placeholder="e.g. Conversion Lift" value={doc.card2} onChange={field("card2")} />
              <label className={L}>Indicator B Magnitude</label>
              <input className={I} placeholder="e.g. +12.5k" value={doc.card2Number} onChange={field("card2Number")} />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-amber-500" />
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter">Tertiary Indicator</span>
              </div>
              <label className={L}>Indicator C Label</label>
              <input className={I} placeholder="e.g. Engagement Rate" value={doc.card3} onChange={field("card3")} />
              <label className={L}>Indicator C Magnitude</label>
              <input className={I} placeholder="e.g. 75%" value={doc.card3Number} onChange={field("card3Number")} />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-amber-500" />
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter">Quaternary Indicator</span>
              </div>
              <label className={L}>Indicator D Label</label>
              <input className={I} placeholder="e.g. New Customers" value={doc.card4} onChange={field("card4")} />
              <label className={L}>Indicator D Magnitude</label>
              <input className={I} placeholder="e.g. 1000" value={doc.card4Number} onChange={field("card4Number")} />
            </div>
          </div>
        </div>

        {/* SEO Matrix */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <ShieldCheck size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Discovery Opt.</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className={L}>SEO Meta Heading</label>
              <input className={I} placeholder="Search engine title..." value={doc.seo?.metaTitle ?? ""} onChange={(e) => setDoc((p: any) => ({ ...p, seo: { ...p.seo, metaTitle: e.target.value } }))} />
            </div>
            <div>
              <label className={L}>SEO Narrative Digest</label>
              <textarea rows={3} className={I} placeholder="Search result snippet..." value={doc.seo?.metaDescription ?? ""} onChange={(e) => setDoc((p: any) => ({ ...p, seo: { ...p.seo, metaDescription: e.target.value } }))} />
            </div>
          </div>
        </div>

        {/* About Brand, Campaign Objective, What We Did, Results */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-lime-50 flex items-center justify-center text-lime-600 border border-lime-100">
              <Sparkles size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Case Study Details</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className={L}>About Brand</label>
              <textarea rows={3} className={I} placeholder="About the brand..." value={doc.aboutBrand} onChange={field("aboutBrand")} />
            </div>
            <div>
              <label className={L}>Campaign Objective</label>
              <textarea rows={3} className={I} placeholder="Campaign objective..." value={doc.campaignObjective} onChange={field("campaignObjective")} />
            </div>
            <div>
              <label className={L}>What We Did</label>
              <textarea rows={3} className={I} placeholder="What we did..." value={doc.whatWeDid} onChange={field("whatWeDid")} />
            </div>
            <div>
              <label className={L}>Results</label>
              <textarea rows={3} className={I} placeholder="Results..." value={doc.results} onChange={field("results")} />
            </div>
          </div>
        </div>

        {/* Results Cards */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
              <BarChart3 size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Results Cards</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={L}>Result Card 1 Label</label>
              <input className={I} placeholder="e.g. Reach Generated" value={doc.resultscard1} onChange={field("resultscard1")} />
            </div>
            <div>
              <label className={L}>Result Card 1 Number</label>
              <input className={I} placeholder="e.g. 5M+" value={doc.resultscard1Number} onChange={field("resultscard1Number")} />
            </div>
            <div>
              <label className={L}>Result Card 2 Label</label>
              <input className={I} placeholder="e.g. More Reach Than Before" value={doc.resultscard2} onChange={field("resultscard2")} />
            </div>
            <div>
              <label className={L}>Result Card 2 Number</label>
              <input className={I} placeholder="e.g. 90%" value={doc.resultscard2Number} onChange={field("resultscard2Number")} />
            </div>
          </div>
        </div>
      </div>

      {uploadField && (
        <UploadPopup
          setClose={() => setUploadField(null)}
          setUrl={(url) => {
            if (uploadField === "imageSrc") setDoc((p: any) => ({ ...p, imageSrc: url }));
            else if (uploadField === "thumbnail") setDoc((p: any) => ({ ...p, thumbnail: url }));
            else if (uploadField === "logoSrc") setDoc((p: any) => ({ ...p, logoSrc: url }));
            else if (uploadField.startsWith("gallery_")) {
              const idx = parseInt(uploadField.split("_")[1]);
              const newImages = [...(doc.images || [])];
              const mediaItem = typeof newImages[idx] === 'string' 
                ? { type: 'image', src: newImages[idx], alt: '' }
                : newImages[idx];
              newImages[idx] = { ...mediaItem, src: url };
              setDoc((p: any) => ({ ...p, images: newImages }));
            }
            setUploadField(null);
          }}
          label={(() => {
            if (uploadField === "imageSrc") return doc.mediaType === "video" ? "Upload Video" : "Upload Hero Image";
            if (uploadField === "thumbnail") return "Upload Manual Thumbnail";
            if (uploadField === "logoSrc") return "Upload Logo";
            if (uploadField.startsWith("gallery_")) {
              const idx = parseInt(uploadField.split("_")[1]);
              const item = doc.images?.[idx];
              return (typeof item === 'object' && item?.type === "video") ? "Upload Video" : "Upload Image";
            }
            return "Upload Media";
          })()}
          accept={(() => {
            if (uploadField === "imageSrc") return doc.mediaType === "video" ? "video/*" : "image/*";
            if (uploadField === "thumbnail") return "image/*";
            if (uploadField === "logoSrc") return "image/*";
            if (uploadField.startsWith("gallery_")) {
              const idx = parseInt(uploadField.split("_")[1]);
              const item = doc.images?.[idx];
              return (typeof item === 'object' && item?.type === "video") ? "video/*" : "image/*";
            }
            return "image/*,video/*";
          })()}
        />
      )}
    </div>
  );
}

