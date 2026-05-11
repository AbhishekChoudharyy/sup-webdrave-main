"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw, Trash2, Plus, HelpCircle, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

const PAGES = ["homepage", "contact", "about", "services"];
const EMPTY = { question: "", answer: "", pages: ["contact"] };

export default function AdminFAQs() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<any>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function load() {
    setLoading(true);
    fetch("/api/admin/faqs").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
  }

  useEffect(() => { load(); }, []);

  function startEdit(item: any) { setForm(item); setEditingId(item._id); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function startNew() { setForm(EMPTY); setEditingId("new"); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  function togglePage(p: string) {
    setForm((prev: any) => {
      const pages = prev.pages.includes(p) ? prev.pages.filter((x: string) => x !== p) : [...prev.pages, p];
      return { ...prev, pages };
    });
  }

  async function handleSave() {
    setSaving(true);
    if (editingId === "new") {
      await fetch("/api/admin/faqs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    } else {
      await fetch(`/api/admin/faqs/${editingId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    }
    await fetch("/api/revalidate?tag=faqs", { method: "POST" });
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000);
    setEditingId(null); load();
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this FAQ?")) return;
    await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    await fetch("/api/revalidate?tag=faqs", { method: "POST" });
    load();
  }

  const I = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const L = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";

  return (
    <div className="p-6 lg:p-12 max-w-5xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-amber-50 text-[10px] font-bold text-amber-600 uppercase tracking-widest">
              Information Arch
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Knowledge Base</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Configure questions that common visitors might have.
          </p>
        </div>
        <button
          onClick={startNew}
          className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
          <Plus size={18} strokeWidth={3} />
          <span>New FAQ Entry</span>
        </button>
      </div>

      {editingId && (
        <div className="mb-12 bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-2xl shadow-black/5 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
              <Sparkles size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">
              {editingId === "new" ? "New Intelligence" : "Refine Intelligence"}
            </h2>
          </div>

          <div className="space-y-6 mb-8">
            <div>
              <label className={L}>Core Inquiry (Question)</label>
              <input className={I} placeholder="e.g. How do you handle delivery?" value={form.question} onChange={(e) => setForm((p: any) => ({ ...p, question: e.target.value }))} />
            </div>
            <div>
              <label className={L}>Resolved Logic (Answer)</label>
              <textarea rows={4} className={I} placeholder="Provide a concise and helpful response..." value={form.answer} onChange={(e) => setForm((p: any) => ({ ...p, answer: e.target.value }))} />
            </div>
            <div>
              <label className={L}>Module Context (Placement Pages)</label>
              <div className="flex flex-wrap gap-3 mt-1">
                {PAGES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePage(p)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-tight border transition-all ${form.pages.includes(p) ? "bg-black border-black text-white shadow-lg shadow-black/10" : "bg-gray-50 border-gray-100 text-gray-400 hover:border-gray-300"}`}
                  >
                    {form.pages.includes(p) && <CheckCircle2 size={12} />}
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all active:scale-[0.98]">
              {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
              <span>{saved ? "Synchronized!" : saving ? "Processing..." : "Commit FAQ"}</span>
            </button>
            <button
              onClick={() => setEditingId(null)}
              className="px-8 py-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-black text-sm font-bold transition-all">
              Discard Changes
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Compiling Knowledge Base...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <div key={item._id} className="p-6 bg-white border border-gray-100 rounded-3xl group hover:border-black/10 hover:shadow-xl hover:shadow-black/5 transition-all duration-300">
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                      <HelpCircle size={16} />
                    </div>
                    <p className="text-sm font-bold text-black">{item.question}</p>
                  </div>
                  <p className="text-xs font-medium text-gray-500 leading-relaxed mb-4">{item.answer}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.pages?.map((p: string) => (
                      <span key={p} className="text-[9px] font-black px-2 py-0.5 rounded-md bg-gray-50 text-gray-400 border border-gray-100 uppercase tracking-tighter">{p}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0">
                  <button onClick={() => startEdit(item)} className="p-2.5 rounded-xl bg-gray-50 hover:bg-black hover:text-white transition-all"><Save size={14} /></button>
                  <button onClick={() => deleteItem(item._id)} className="p-2.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-all"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

