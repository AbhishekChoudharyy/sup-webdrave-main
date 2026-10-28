"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, RefreshCw, ArrowLeft, Info, ShieldCheck, Sparkles, Image as ImageIcon, Zap, Type, Upload } from "lucide-react";
import Link from "next/link";
import UploadPopup from "@/components/admin/UploadPopup";

const EMPTY = {
  slug: "",
  title: "",
  category: "Marketing",
  author: "",
  readTime: "5 min read",
  publishDate: "",

  excerpt: "",
  coverImage: "",
  coverImageAlt: "",
  
  titleLine1: "",
  titleCrossWord: "",
  titleLine2: "",

  introHeading: "",
  introText: "",

  media1Src: "",
  media1Alt: "",

  section1Heading: "",
  section1Text: "",

  quoteText: "",
  quoteAuthor: "",

  section2Heading: "",
  section2Text: "",

  media2Src: "",
  media2Alt: "",

  conclusionHeading: "",
  conclusionText: "",

  status: "draft",
  
  seo: { metaTitle: "", metaDescription: "" },
};

export default function BlogEditor() {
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
      fetch(`/api/admin/blogs/${id}`).then((r) => r.json()).then((d) => {
        // Format date for date input
        if (d.publishDate) {
           d.publishDate = new Date(d.publishDate).toISOString().split('T')[0];
        }
        setDoc(d); 
        setLoading(false); 
      });
    }
  }, [id]);

  function field(key: string) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setDoc((p: any) => ({ ...p, [key]: e.target.value }));
  }

  async function handleSave() {
    setSaving(true); setError("");
    try {
      const payload = { ...doc };
      if (!payload.publishDate) payload.publishDate = null;
      
      const res = isNew
        ? await fetch("/api/admin/blogs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
        : await fetch(`/api/admin/blogs/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) { setError((await res.json()).error || "Failed"); return; }
      await fetch("/api/revalidate?tag=blogs", { method: "POST" });
      setSaved(true); setTimeout(() => setSaved(false), 2500);
      if (isNew) { const d = await res.json(); router.replace(`/admin/blogs/${d._id}`); }
    } catch { setError("Network error"); }
    finally { setSaving(false); }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] grayscale opacity-50 font-Inter">
      <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
      <p className="text-sm font-black text-gray-400 uppercase tracking-widest">Hydrating Editor...</p>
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
            href="/admin/blogs" 
            className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all shadow-sm"
          >
            <ArrowLeft size={18} strokeWidth={2.5} />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="px-2 py-0.5 rounded-md bg-blue-50 text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                Blog Article
              </div>
            </div>
            <h1 className="text-3xl font-bold text-black font-Gilroy truncate max-w-[300px] md:max-w-md">
              {isNew ? "Draft New Article" : `Edit: ${doc.title}`}
            </h1>
          </div>
        </div>
        <button 
          onClick={handleSave} 
          disabled={saving} 
          className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
          <span>{saved ? "Published!" : saving ? "Saving..." : "Commit Article"}</span>
        </button>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold uppercase tracking-widest flex items-center gap-3 animate-shake">
          <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          {error}
        </div>
      )}

      <div className="space-y-8">
        {/* Basic Article Data */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-black border border-primary/20">
              <Info size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Core Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className={L}>Article Title</label>
              <input className={I} placeholder="e.g. 5 Trends in Creator Marketing" value={doc.title} onChange={field("title")} />
            </div>
            <div>
              <label className={L}>System Path (Slug)</label>
              <input 
                className={I} 
                placeholder="e.g. creator-marketing-trends" 
                value={doc.slug} 
                onChange={(e) => setDoc((p: any) => ({ ...p, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") }))} 
                onBlur={() => setDoc((p: any) => ({ ...p, slug: (p.slug || "").replace(/^-+|-+$/g, "") }))}
              />
            </div>
            <div>
              <label className={L}>Publication Status</label>
              <select className={I} value={doc.status} onChange={field("status")}> 
                <option value="published">Production (Visible)</option>
                <option value="draft">Ghost (Staging)</option>
              </select>
            </div>
            <div>
              <label className={L}>Category</label>
              <select className={I} value={doc.category} onChange={field("category")}>
                <option value="Marketing">Marketing</option>
                <option value="Trends">Trends</option>
                <option value="Company News">Company News</option>
                <option value="Case Studies">Case Studies</option>
                <option value="Guides">Guides</option>
              </select>
            </div>
            <div>
              <label className={L}>Author Name</label>
              <input className={I} placeholder="e.g. John Doe" value={doc.author} onChange={field("author")} />
            </div>
            <div>
              <label className={L}>Publish Date</label>
              <input type="date" className={I} value={doc.publishDate || ""} onChange={field("publishDate")} />
            </div>
            <div>
              <label className={L}>Read Time</label>
              <input className={I} placeholder="e.g. 5 min read" value={doc.readTime} onChange={field("readTime")} />
            </div>
            <div className="md:col-span-2">
              <label className={L}>Short Excerpt (Listings & Cards)</label>
              <textarea rows={3} className={I} placeholder="A short summary for previews..." value={doc.excerpt} onChange={field("excerpt")} />
            </div>
            {/* Cover Image */}
            <div className="md:col-span-2 space-y-4">
              <label className={L}>Cover Image URL</label>
              <div className="flex gap-4 items-start">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-50 hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  {doc.coverImage ? (
                    <img src={doc.coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon size={24} className="text-gray-200" />
                  )}
                </div>
                <div className="relative flex-grow">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input className={`${I} pl-12`} placeholder="/assets/blog/cover-01.jpg" value={doc.coverImage} onChange={field("coverImage")} />
                </div>
                <button
                  type="button"
                  onClick={() => setUploadField("coverImage")}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"
                >
                  <Upload size={14} strokeWidth={2.5} />
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Header Titles */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
              <Type size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Page Layout Header</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className={L}>Title Line 1</label>
              <input className={I} placeholder="e.g. Welcome" value={doc.titleLine1} onChange={field("titleLine1")} />
            </div>
            <div>
              <label className={L}>Cross/Accented Word</label>
              <input className={I} placeholder="e.g. To" value={doc.titleCrossWord} onChange={field("titleCrossWord")} />
            </div>
            <div>
              <label className={L}>Title Line 2</label>
              <input className={I} placeholder="e.g. The Future" value={doc.titleLine2} onChange={field("titleLine2")} />
            </div>
          </div>
        </div>

        {/* Structural Content Sections */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <Type size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy uppercase text-sm tracking-widest">Article Content Sections</h2>
          </div>
          <div className="space-y-8">
            {/* Intro */}
            <div className="pb-6 border-b border-gray-100">
              <label className={L}>Intro Heading</label>
              <input className={I} placeholder="H2 Heading..." value={doc.introHeading} onChange={field("introHeading")} />
              <div className="mt-4">
                <label className={L}>Intro Text</label>
                <textarea rows={4} className={I} placeholder="Paragraph content..." value={doc.introText} onChange={field("introText")} />
              </div>
            </div>

            {/* Media 1 */}
            <div className="pb-6 border-b border-gray-100">
              <label className={L}>Inline Media 1 URL</label>
              <div className="flex gap-4 items-center mt-2">
                <input className={I} placeholder="/assets/blog/inline-1.jpg" value={doc.media1Src} onChange={field("media1Src")} />
                <button
                  type="button"
                  onClick={() => setUploadField("media1Src")}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"
                >
                  <Upload size={14} strokeWidth={2.5} />
                  Upload
                </button>
              </div>
              {doc.media1Src && (
                <div className="mt-4 w-32 h-24 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                  <img src={doc.media1Src} className="max-w-full max-h-full object-contain" alt="Preview" />
                </div>
              )}
            </div>

            {/* Section 1 */}
            <div className="pb-6 border-b border-gray-100">
              <label className={L}>Body Section 1 Heading</label>
              <input className={I} placeholder="H3 Heading..." value={doc.section1Heading} onChange={field("section1Heading")} />
              <div className="mt-4">
                <label className={L}>Body Section 1 Text</label>
                <textarea rows={4} className={I} placeholder="Paragraph content..." value={doc.section1Text} onChange={field("section1Text")} />
              </div>
            </div>

            {/* Quote Block */}
            <div className="pb-6 border-b border-gray-100">
              <label className={L}>Pull-Quote / Highlight</label>
              <textarea rows={2} className={I} placeholder="Quote text..." value={doc.quoteText} onChange={field("quoteText")} />
              <div className="mt-4">
                <label className={L}>Quote Author (Optional)</label>
                <input className={I} placeholder="Author name..." value={doc.quoteAuthor} onChange={field("quoteAuthor")} />
              </div>
            </div>

            {/* Section 2 */}
            <div className="pb-6 border-b border-gray-100">
              <label className={L}>Body Section 2 Heading</label>
              <input className={I} placeholder="H3 Heading..." value={doc.section2Heading} onChange={field("section2Heading")} />
              <div className="mt-4">
                <label className={L}>Body Section 2 Text</label>
                <textarea rows={4} className={I} placeholder="Paragraph content..." value={doc.section2Text} onChange={field("section2Text")} />
              </div>
            </div>
            
            {/* Media 2 */}
            <div className="pb-6 border-b border-gray-100">
              <label className={L}>Inline Media 2 URL</label>
              <div className="flex gap-4 items-center mt-2">
                <input className={I} placeholder="/assets/blog/inline-2.jpg" value={doc.media2Src} onChange={field("media2Src")} />
                <button
                  type="button"
                  onClick={() => setUploadField("media2Src")}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"
                >
                  <Upload size={14} strokeWidth={2.5} />
                  Upload
                </button>
              </div>
              {doc.media2Src && (
                <div className="mt-4 w-32 h-24 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
                  <img src={doc.media2Src} className="max-w-full max-h-full object-contain" alt="Preview" />
                </div>
              )}
            </div>

            {/* Conclusion */}
            <div>
              <label className={L}>Conclusion Heading</label>
              <input className={I} placeholder="H2 Heading..." value={doc.conclusionHeading} onChange={field("conclusionHeading")} />
              <div className="mt-4">
                <label className={L}>Conclusion Text</label>
                <textarea rows={4} className={I} placeholder="Paragraph content..." value={doc.conclusionText} onChange={field("conclusionText")} />
              </div>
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
      </div>

      {uploadField && (
        <UploadPopup
          setClose={() => setUploadField(null)}
          setUrl={(url) => {
            setDoc((p: any) => ({ ...p, [uploadField]: url }));
            setUploadField(null);
          }}
          label={`Upload ${uploadField === 'coverImage' ? 'Cover' : uploadField === 'media1Src' ? 'Media 1' : 'Media 2'}`}
        />
      )}
    </div>
  );
}
