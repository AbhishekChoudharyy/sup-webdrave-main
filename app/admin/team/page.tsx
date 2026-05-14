"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw, Trash2, Plus, Users, ShieldCheck, Sparkles, Image as ImageIcon, ExternalLink, Linkedin, Instagram, Twitter, Github, Upload } from "lucide-react";
import UploadPopup from "@/components/admin/UploadPopup";

const EMPTY = { name: "", role: "", subtitle: "", description: "", image: "", connectLink: "", socials: [], order: 0 };

export default function AdminTeam() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<any>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);

  function load() {
    setLoading(true);
    fetch("/api/admin/team").then((r) => r.json()).then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
  }

  useEffect(() => { load(); }, []);

  async function handleSave() {
    setSaving(true);
    if (editingId === "new") {
      await fetch("/api/admin/team", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    } else {
      await fetch(`/api/admin/team/${editingId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    }
    await fetch("/api/revalidate?tag=team", { method: "POST" });
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000);
    setEditingId(null); load();
  }

  async function deleteItem(id: string) {
    if (!confirm("Remove this team member from the roster?")) return;
    await fetch(`/api/admin/team/${id}`, { method: "DELETE" });
    load();
  }

  const I = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const labelClass = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";

  return (
    <div className="p-6 lg:p-12 max-w-5xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-violet-50 text-[10px] font-bold text-violet-600 uppercase tracking-widest">
              Human Capital
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Team Collective</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Showcase the talent driving the agency's evolution.
          </p>
        </div>
        <button 
          onClick={() => { setForm(EMPTY); setEditingId("new"); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-2xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus size={18} strokeWidth={3} />
          <span>New Member</span>
        </button>
      </div>

      {editingId && (
        <div className="mb-12 bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-2xl shadow-black/5 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
              <Sparkles size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">
              {editingId === "new" ? "Onboard Member" : "Refine Identity"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className={labelClass}>Full Identity (Name)</label>
              <input className={I} placeholder="e.g. Alex Rivera" value={form.name} onChange={(e) => setForm((p: any) => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label className={labelClass}>Organizational Role</label>
              <input className={I} placeholder="e.g. Lead Strategist" value={form.role} onChange={(e) => setForm((p: any) => ({ ...p, role: e.target.value }))} />
            </div>
            <div>
              <label className={labelClass}>Thematic Subtitle</label>
              <input className={I} placeholder="e.g. Innovation Architect" value={form.subtitle} onChange={(e) => setForm((p: any) => ({ ...p, subtitle: e.target.value }))} />
            </div>
            <div>
              <label className={labelClass}>Visual Asset (Image)</label>
              <div className="flex gap-3 items-center">
                <div className="relative flex-1">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input className={`${I} pl-12`} placeholder="/assets/team/alex.jpg" value={form.image} onChange={(e) => setForm((p: any) => ({ ...p, image: e.target.value }))} />
                </div>
                <button
                  type="button"
                  onClick={() => setUploadOpen(true)}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all"
                >
                  <Upload size={14} strokeWidth={2.5} />
                  Upload
                </button>
              </div>
              {form.image && (
                <div className="mt-2 w-16 h-16 rounded-2xl overflow-hidden border border-gray-100">
                  <img src={form.image} alt="" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Professional Brief (Description)</label>
              <textarea rows={3} className={I} placeholder="Brief history and core expertise..." value={form.description} onChange={(e) => setForm((p: any) => ({ ...p, description: e.target.value }))} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Interaction Destination (Connect Link URL)</label>
              <div className="relative">
                <ExternalLink className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input className={`${I} pl-12`} placeholder="e.g. https://calendly.com/your-profile" value={form.connectLink || ""} onChange={(e) => setForm((p: any) => ({ ...p, connectLink: e.target.value }))} />
              </div>
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-2">
                 <label className={labelClass}>Digital Connectivity (Socials)</label>
               </div>
               <button 
                type="button" 
                onClick={() => setForm((p: any) => ({ ...p, socials: [...p.socials, { platform: "instagram", href: "" }] }))} 
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-100 hover:bg-gray-50 text-[10px] font-black uppercase transition-all"
              >
                <Plus size={12} strokeWidth={3} /> Append Link
              </button>
            </div>
            <div className="space-y-3">
              {form.socials.map((s: any, i: number) => (
                <div key={i} className="flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 items-center animate-in fade-in slide-in-from-left-2">
                  <div className="w-48 flex-shrink-0">
                    <select className={`${I} !py-2 !px-4`} value={s.platform} onChange={(e) => {
                      const soc = [...form.socials]; soc[i] = { ...soc[i], platform: e.target.value };
                      setForm((p: any) => ({ ...p, socials: soc }));
                    }}>
                      <option value="instagram">Instagram</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="x">X / Twitter</option>
                      <option value="github">Github</option>
                    </select>
                  </div>
                  <input className={`${I} !py-2 !px-4`} placeholder="Professional URL link" value={s.href} onChange={(e) => {
                    const soc = [...form.socials]; soc[i] = { ...soc[i], href: e.target.value };
                    setForm((p: any) => ({ ...p, socials: soc }));
                  }} />
                  <button type="button" onClick={() => setForm((p: any) => ({ ...p, socials: p.socials.filter((_: any, idx: number) => idx !== i) }))} className="p-3 rounded-xl bg-red-50 text-red-400 hover:bg-red-600 hover:text-white transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {form.socials.length === 0 && (
                <div className="text-center py-6 border-2 border-dashed border-gray-100 rounded-2xl">
                  <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest italic">No connectivity links defined</p>
                </div>
              )}
            </div>
          </div>

          {uploadOpen && (
            <UploadPopup
              setClose={() => setUploadOpen(false)}
              setUrl={(url) => { setForm((p: any) => ({ ...p, image: url })); setUploadOpen(false); }}
              label="Upload Team Photo"
              accept="image/*"
            />
          )}

          <div className="flex gap-4">
            <button 
              onClick={handleSave} 
              disabled={saving} 
              className="flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all active:scale-[0.98]"
            >
              {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
              <span>{saved ? "Synchronized!" : saving ? "Processing..." : "Commit Member"}</span>
            </button>
            <button 
              onClick={() => setEditingId(null)} 
              className="px-8 py-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-black text-sm font-bold transition-all"
            >
              Cancel Onboarding
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 grayscale opacity-50">
          <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Scanning Talent Matrix...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <div key={item._id} className="bg-white border border-gray-100 rounded-[2.5rem] p-6 group hover:border-black/10 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 flex flex-col sm:flex-row gap-6">
              <div className="w-24 h-24 rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-200">
                    <Users size={32} />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-black font-Gilroy">{item.name}</h3>
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mt-1">{item.role}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                   {item.socials?.map((s: any, idx: number) => (
                     <span key={idx} className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100">
                        {s.platform === 'linkedin' && <Linkedin size={14} />}
                        {s.platform === 'instagram' && <Instagram size={14} />}
                        {s.platform === 'x' && <Twitter size={14} />}
                        {s.platform === 'github' && <Github size={14} />}
                     </span>
                   ))}
                </div>
              </div>
              <div className="flex sm:flex-col gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-all">
                <button 
                  onClick={() => { setForm(item); setEditingId(item._id); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
                  className="flex-1 sm:flex-none p-3 rounded-xl bg-gray-50 hover:bg-black hover:text-white transition-all text-black"
                >
                  <PencilIcon size={16} />
                </button>
                <button 
                  onClick={() => deleteItem(item._id)} 
                  className="flex-1 sm:flex-none p-3 rounded-xl bg-red-50 text-red-400 hover:bg-red-600 hover:text-white transition-all"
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

function PencilIcon({ size }: { size: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}

