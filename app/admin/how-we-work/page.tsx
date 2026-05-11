"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw, ArrowLeft, Plus, Pencil, Trash2, Layers } from "lucide-react";

const EMPTY = {
  step: "",
  title: "",
  description: "",
  status: "published",
  order: 0,
};

export default function AdminHowWeWork() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [currentDoc, setCurrentDoc] = useState<any>(EMPTY);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function load() {
    setLoading(true);
    fetch("/api/admin/how-we-work").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
  }

  useEffect(() => { load(); }, []);

  async function deleteItem(id: string) {
    if (!confirm("Delete this step?")) return;
    await fetch(`/api/admin/how-we-work/${id}`, { method: "DELETE" });
    await fetch("/api/revalidate?tag=how-we-work", { method: "POST" });
    load();
  }

  function startNew() {
    setCurrentDoc(EMPTY);
    setIsNew(true);
    setEditing(true);
    setError("");
  }

  function startEdit(item: any) {
    setCurrentDoc(item);
    setIsNew(false);
    setEditing(true);
    setError("");
  }

  function cancelEdit() {
    setEditing(false);
    setCurrentDoc(EMPTY);
    setError("");
  }

  function setField(key: string, value: any) {
    setCurrentDoc((p: any) => ({ ...p, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const res = isNew
        ? await fetch("/api/admin/how-we-work", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(currentDoc) })
        : await fetch(`/api/admin/how-we-work/${currentDoc._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(currentDoc) });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Failed to save");
        return;
      }
      await fetch("/api/revalidate?tag=how-we-work", { method: "POST" });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      if (isNew) {
        const d = await res.json();
        setItems(prev => [...prev, d]);
      } else {
        setItems(prev => prev.map(item => item._id === currentDoc._id ? currentDoc : item));
      }
      setEditing(false);
      setCurrentDoc(EMPTY);
    } catch { setError("Network error"); }
    finally { setSaving(false); }
  }

  const labelClass = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";
  const inputClass = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const textareaClass = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300 resize-none";
  const sectionClass = "bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden";

  if (editing) {
    return (
      <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-5">
            <button onClick={cancelEdit} className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all shadow-sm">
              <ArrowLeft size={18} strokeWidth={2.5} />
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-[10px] font-black text-emerald-600 uppercase tracking-widest">Editor</span>
                {!isNew && <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">ID: {currentDoc._id}</span>}
              </div>
              <h1 className="text-3xl font-bold text-black font-Gilroy">{isNew ? "New Process Step" : currentDoc.title || "Edit Step"}</h1>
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
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Basic Information */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-primary-2/10 flex items-center justify-center">
              <span className="text-primary-2 font-bold">📋</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-black font-Gilroy">Process Step Details</h2>
              <p className="text-sm text-muted-foreground">Configure the step number, title, and description for this process step.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Step Number */}
            <div>
              <label className={labelClass}>Step Number</label>
              <input
                type="text"
                placeholder="e.g., 01, 02, 03..."
                value={currentDoc.step}
                onChange={(e) => setField("step", e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Order */}
            <div>
              <label className={labelClass}>Display Order</label>
              <input
                type="number"
                placeholder="0"
                value={currentDoc.order}
                onChange={(e) => setField("order", parseInt(e.target.value) || 0)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Title */}
          <div className="mt-6">
            <label className={labelClass}>Step Title</label>
            <input
              type="text"
              placeholder="e.g., Research, Branding, Content Strategy..."
              value={currentDoc.title}
              onChange={(e) => setField("title", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div className="mt-6">
            <label className={labelClass}>Step Description</label>
            <textarea
              rows={4}
              placeholder="Describe what happens in this step of the process..."
              value={currentDoc.description}
              onChange={(e) => setField("description", e.target.value)}
              className={textareaClass}
            />
          </div>

          {/* Status */}
          <div className="mt-6">
            <label className={labelClass}>Status</label>
            <select
              value={currentDoc.status}
              onChange={(e) => setField("status", e.target.value)}
              className={inputClass}
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto font-Inter">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-primary-2/10 text-[10px] font-bold text-primary-2 uppercase tracking-widest">
              Process Steps
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">How We Work</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            You have <span className="text-black font-bold">{items.length}</span> active step{items.length !== 1 ? "s" : ""} in your process.
          </p>
        </div>
        <button onClick={startNew} className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
          <Plus size={18} strokeWidth={3} />
          <span>Add New Step</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Synchronizing Database...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Layers className="text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-gray-400 mb-2">No Process Steps Yet</h3>
          <p className="text-sm text-gray-500 mb-6 max-w-sm text-center">
            Start building your process timeline by adding your first step.
          </p>
          <button onClick={startNew} className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
            <Plus size={18} strokeWidth={3} />
            <span>Add First Step</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div 
              key={item._id} 
              className="bg-white border border-gray-100 rounded-[2rem] p-6 group hover:border-black/10 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Layers size={40} />
              </div>

              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
                  <span className="text-sm font-black">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-black group-hover:text-primary-2 transition-colors line-clamp-1">{item.title}</h3>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'published' ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                    <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{item.status}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm font-medium text-gray-500 leading-relaxed line-clamp-3 mb-6 flex-1 italic">
                &quot;{item.description}&quot;
              </p>

              <div className="flex items-center justify-between pt-5 border-t border-gray-50 mt-auto">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  Order Index: {item.order}
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                  <button 
                    onClick={() => startEdit(item)} 
                    className="p-2 rounded-xl bg-gray-50 hover:bg-black hover:text-white transition-all shadow-sm"
                  >
                    <Pencil size={14} />
                  </button>
                  <button 
                    onClick={() => deleteItem(item._id)} 
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-all shadow-sm"
                  >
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