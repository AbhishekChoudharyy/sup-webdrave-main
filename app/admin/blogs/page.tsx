"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, RefreshCw, FileText, Save, ShieldCheck } from "lucide-react";

export default function AdminBlogs() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [homepage, setHomepage] = useState<any>(null);
  const [savingSeo, setSavingSeo] = useState(false);
  const [savedSeo, setSavedSeo] = useState(false);

  function load() {
    setLoading(true);
    fetch("/api/admin/blogs").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
    fetch("/api/admin/homepage").then((r) => r.json()).then((d) => setHomepage(d));
  }

  useEffect(() => { load(); }, []);

  async function deleteItem(id: string) {
    if (!confirm("Remove this blog post from the site?")) return;
    await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    await fetch("/api/revalidate?tag=blogs", { method: "POST" });
    load();
  }

  async function handleSaveSeo() {
    if (!homepage) return;
    setSavingSeo(true);
    try {
      await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(homepage),
      });
      await fetch("/api/revalidate?tag=blogs", { method: "POST" });
      setSavedSeo(true);
      setTimeout(() => setSavedSeo(false), 2000);
    } catch (e) {
      console.error(e);
    } finally {
      setSavingSeo(false);
    }
  }

  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-blue-50 text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Insights & Content
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Blog Management</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Publish articles, share insights, and manage your content hub.
          </p>
        </div>
        <Link 
          href="/admin/blogs/new" 
          className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-2xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus size={18} strokeWidth={3} />
          <span>New Blog Post</span>
        </Link>
      </div>

      {/* Blogs Listing Page SEO */}
      <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-black font-Gilroy">Blogs Listing Page SEO</h2>
              <p className="text-muted-foreground text-xs font-medium">Configure search engine values for the main /blogs page</p>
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
                value={homepage.blogsSeo?.metaTitle ?? ""}
                onChange={(e) => setHomepage((p: any) => ({
                  ...p,
                  blogsSeo: { ...(p.blogsSeo || {}), metaTitle: e.target.value }
                }))}
                placeholder="e.g. Insights & Updates | SUP"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Meta Description</label>
              <textarea
                rows={2}
                className="w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                value={homepage.blogsSeo?.metaDescription ?? ""}
                onChange={(e) => setHomepage((p: any) => ({
                  ...p,
                  blogsSeo: { ...(p.blogsSeo || {}), metaDescription: e.target.value }
                }))}
                placeholder="e.g. Dive into our latest strategies..."
              />
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Loading Content...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-32 bg-white border border-gray-100 rounded-[3rem] shadow-sm">
          <div className="w-16 h-16 rounded-[2rem] bg-gray-50 flex items-center justify-center mx-auto mb-6 text-gray-300">
            <FileText size={32} />
          </div>
          <p className="text-black font-bold text-lg">No articles yet.</p>
          <p className="text-muted-foreground text-sm mt-1 max-w-xs mx-auto">Start writing your first blog post to engage your audience.</p>
          <Link href="/admin/blogs/new" className="mt-8 inline-flex items-center gap-2 text-black hover:text-primary-2 font-black text-sm uppercase tracking-widest transition-all">
            Start Writing <Plus size={14} strokeWidth={3} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <div key={item._id} className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-white border border-gray-100 rounded-[2rem] hover:border-black/10 hover:shadow-xl hover:shadow-black/5 transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="relative w-24 h-16 rounded-2xl bg-gray-50 overflow-hidden border border-gray-100 flex-shrink-0">
                  {item.coverImage ? (
                    <img src={item.coverImage} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-200">
                      <FileText size={20} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-lg font-bold text-black font-Gilroy line-clamp-1">{item.title}</p>
                    <span className={`text-[9px] whitespace-nowrap font-black px-1.5 py-0.5 rounded-md uppercase tracking-tighter ${item.status === 'published' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">/{item.slug}</p>
                    <span className="w-1 h-1 rounded-full bg-gray-200 hidden md:block" />
                    <p className="text-xs font-medium text-gray-400">{item.category}</p>
                    {item.author && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-gray-200 hidden md:block" />
                        <p className="text-xs font-medium text-gray-400">By {item.author}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 mt-6 md:mt-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all">
                <Link 
                  href={`/admin/blogs/${item._id}`} 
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
