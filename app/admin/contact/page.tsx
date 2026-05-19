"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw, Mail, Phone, MessageSquare, ShieldCheck, Sparkles, Send, Link } from "lucide-react";

export default function AdminContact() {
  const [doc, setDoc] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/contact").then((r) => r.json()).then((d) => { setDoc(d); setLoading(false); });
  }, []);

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
    await fetch("/api/admin/contact", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(doc) });
    await fetch("/api/revalidate?tag=contact", { method: "POST" });
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2500);
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] grayscale opacity-50 font-Inter">
      <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
      <p className="text-sm font-black text-gray-400 uppercase tracking-widest">Calibrating Inquiry Gateway...</p>
    </div>
  );

  const L = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";
  const I = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const S = "bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden";

  return (
    <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-emerald-50 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
              Comm. Gateway
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">Inquiry Experience</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Configure how visitors interact with your brand's digital terminal.
          </p>
        </div>
        <button 
          onClick={handleSave} 
          disabled={saving} 
          className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
          <span>{saved ? "Synchronized!" : saving ? "Processing..." : "Commit Gateway"}</span>
        </button>
      </div>

      <div className="space-y-8">
        {/* Interaction Hero */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-black border border-primary/20">
              <MessageSquare size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Interaction Hero</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={L}>Regular Heading (Line 1)</label>
              <input className={I} placeholder="e.g. READY TO" value={doc.headingLine1 ?? ""} onChange={(e) => setField("headingLine1", e.target.value)} />
            </div>
            <div>
              <label className={L}>Logic Accent (Crossed Word)</label>
              <input className={I} placeholder="e.g. SETTLE" value={doc.headingCrossWord ?? ""} onChange={(e) => setField("headingCrossWord", e.target.value)} />
            </div>
            <div>
              <label className={L}>Regular Heading (Line 2)</label>
              <input className={I} placeholder="e.g. START YOUR" value={doc.headingLine2 ?? ""} onChange={(e) => setField("headingLine2", e.target.value)} />
            </div>
            <div>
              <label className={L}>Regular Heading (Line 3)</label>
              <input className={I} placeholder="e.g. EVOLUTION?" value={doc.headingLine3 ?? ""} onChange={(e) => setField("headingLine3", e.target.value)} />
            </div>
            <div>
              <label className={L}>Interaction Label (CTA)</label>
              <div className="relative">
                <Send className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                <input className={`${I} pl-12`} placeholder="e.g. GET IN TOUCH" value={doc.ctaText ?? ""} onChange={(e) => setField("ctaText", e.target.value)} />
              </div>
            </div>
            <div>
              <label className={L}>Interaction Destination (URL)</label>
              <div className="relative">
                <Link className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                <input className={`${I} pl-12`} placeholder="e.g. /contact-us or Calendly link" value={doc.ctaLink ?? ""} onChange={(e) => setField("ctaLink", e.target.value)} />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className={L}>System Brief (Description)</label>
              <textarea rows={3} className={I} placeholder="A short welcoming message..." value={doc.description ?? ""} onChange={(e) => setField("description", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Global Access Points */}
        <div className={S}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
              <Mail size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">Global Access Points</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={L}>Digital Correspondence (Email)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input className={`${I} pl-12`} placeholder="hello@supdigital.agency" value={doc.contactInfo?.email ?? ""} onChange={(e) => setField("contactInfo.email", e.target.value)} />
              </div>
            </div>
            <div>
              <label className={L}>Direct Voice Link (Phone)</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input className={`${I} pl-12`} placeholder="+1 (555) 000-0000" value={doc.contactInfo?.phone ?? ""} onChange={(e) => setField("contactInfo.phone", e.target.value)} />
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
            <h2 className="text-xl font-bold text-black font-Gilroy">Discovery Metadata</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className={L}>Meta Identification Header</label>
              <input className={I} placeholder="Contact | SUP Digital Agency" value={doc.seo?.metaTitle ?? ""} onChange={(e) => setField("seo.metaTitle", e.target.value)} />
            </div>
            <div>
              <label className={L}>Meta Narrative Brief</label>
              <textarea rows={3} className={I} placeholder="Description for search lists..." value={doc.seo?.metaDescription ?? ""} onChange={(e) => setField("seo.metaDescription", e.target.value)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

