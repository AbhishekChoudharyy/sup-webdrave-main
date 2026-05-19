"use client";

import { useEffect, useState } from "react";
import {
  Save,
  RefreshCw,
  Trash2,
  Plus,
  Info,
  Milestone,
  Users,
  ShieldCheck,
  Sparkles,
  Image as ImageIcon,
  Upload,
} from "lucide-react";
import UploadPopup from "@/components/admin/UploadPopup";
import CustomVideo from "@/components/small/CustomVideo";

type JourneyItem = {
  date: string;
  title: string;
  image: string;
  rotate: number;
  translate: string;
};

export default function AdminAbout() {
  const [doc, setDoc] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadJourneyIdx, setUploadJourneyIdx] = useState<number | null>(null);
  const [uploadHeroIdx, setUploadHeroIdx] = useState<number | null>(null);
  const [uploadThumbnailIdx, setUploadThumbnailIdx] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/admin/about")
      .then((r) => r.json())
      .then((d) => {
        setDoc(d);
        setLoading(false);
      });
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

  function addJourneyItem() {
    const items = [
      ...(doc.journey?.items ?? []),
      { date: "", title: "", image: "", rotate: 0, translate: "0px" },
    ];
    setField("journey.items", items);
  }

  function removeJourneyItem(i: number) {
    const items = doc.journey.items.filter((_: any, idx: number) => idx !== i);
    setField("journey.items", items);
  }

  async function handleSave() {
    setSaving(true);
    await fetch("/api/admin/about", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doc),
    });
    await fetch("/api/revalidate?tag=about", { method: "POST" });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] grayscale opacity-50">
        <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
          Initialising Narrative Modules...
        </p>
      </div>
    );

  const labelClass =
    "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";
  const inputClass =
    "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
  const sectionClass =
    "bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative overflow-hidden";

  return (
    <div className="p-6 lg:p-12 max-w-4xl mx-auto font-Inter pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="px-2 py-0.5 rounded-md bg-violet-50 text-[10px] font-bold text-violet-600 uppercase tracking-widest">
              Brand Story
            </div>
          </div>
          <h1 className="text-3xl font-bold text-black font-Gilroy">
            About Us Console
          </h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Redefine your narrative, journey, and team positioning.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
          {saving ? (
            <RefreshCw size={18} className="animate-spin" />
          ) : (
            <Save size={18} strokeWidth={2.5} />
          )}
          <span>
            {saved
              ? "Synchronized!"
              : saving
                ? "Processing..."
                : "Commit Narrative"}
          </span>
        </button>
      </div>

      <div className="space-y-8">
        {/* Hero Experience */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-black border border-primary/20">
              <Info size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">
              Hero Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Badge Label</label>
              <input
                className={inputClass}
                value={doc.hero?.badge ?? ""}
                onChange={(e) => setField("hero.badge", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Main Heading (Line 1)</label>
              <input
                className={inputClass}
                value={doc.hero?.headingLine1 ?? ""}
                onChange={(e) => setField("hero.headingLine1", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Highlight Accent Word</label>
              <input
                className={inputClass}
                value={doc.hero?.headingAccentWord ?? ""}
                onChange={(e) =>
                  setField("hero.headingAccentWord", e.target.value)
                }
              />
            </div>
            <div>
              <label className={labelClass}>Heading (Line 2)</label>
              <input
                className={inputClass}
                value={doc.hero?.headingLine2 ?? ""}
                onChange={(e) => setField("hero.headingLine2", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Heading (Line 3 / Finish)</label>
              <input
                className={inputClass}
                value={doc.hero?.headingLine3 ?? ""}
                onChange={(e) => setField("hero.headingLine3", e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>
                Thematic Narrative (Subtitle)
              </label>
              <textarea
                rows={3}
                className={inputClass}
                value={doc.hero?.subtitle ?? ""}
                onChange={(e) => setField("hero.subtitle", e.target.value)}
              />
            </div>
          </div>
        </div>
        
        {/* Hero Visual Media experience */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <ImageIcon size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy text-base uppercase tracking-tighter">
              Hero Graphic Assets
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((idx) => (
              <div key={idx} className="p-6 bg-gray-50 rounded-3xl border border-gray-100/50">
                  <label className={labelClass}>Asset Slot {idx} ({idx <= 2 ? 'Portrait' : 'Square'})</label>
                  
                  <div className="mb-4">
                    <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1 block">Type</label>
                    <div className="flex gap-2">
                      <select
                        className={`${inputClass} flex-1 !py-2`}
                        value={doc.hero?.[`media${idx}Type`] ?? "image"}
                        onChange={(e) => setField(`hero.media${idx}Type`, e.target.value)}
                      >
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                      <select
                        className={`${inputClass} w-32 !py-2`}
                        value={doc.hero?.[`media${idx}Layout`] ?? (idx <= 2 ? "vertical" : "rectangle")}
                        onChange={(e) => setField(`hero.media${idx}Layout`, e.target.value)}
                      >
                        <option value="vertical">Vertical (9:16)</option>
                        <option value="rectangle">Rectangle (4:4)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 items-center mb-4">
                    <input 
                      className={inputClass}
                      value={doc.hero?.[`media${idx}`] ?? ""}
                      onChange={(e) => setField(`hero.media${idx}`, e.target.value)}
                      placeholder={doc.hero?.[`media${idx}Type`] === "video" ? "/videos/hero-asset.mp4" : "/images/hero-asset.png"}
                    />
                    <button
                      type="button"
                      onClick={() => setUploadHeroIdx(idx)}
                      className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-white hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all shadow-sm"
                    >
                      <Upload size={14} strokeWidth={2.5} />
                    </button>
                  </div>

                  {doc.hero?.[`media${idx}Type`] === "video" && (
                    <div className="mb-4">
                      <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1 block">Manual Thumbnail (Poster)</label>
                      <div className="flex gap-3 items-center">
                        <input 
                          className={inputClass}
                          value={doc.hero?.[`media${idx}Thumbnail`] ?? ""}
                          onChange={(e) => setField(`hero.media${idx}Thumbnail`, e.target.value)}
                          placeholder="/images/video-poster.png"
                        />
                        <button
                          type="button"
                          onClick={() => setUploadThumbnailIdx(idx)}
                          className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-white hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all shadow-sm"
                        >
                          <Upload size={14} strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  )}

                  {doc.hero?.[`media${idx}`] && (
                    <div className={`relative rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm flex items-center justify-center ${doc.hero?.[`media${idx}Layout`] === 'rectangle' ? 'aspect-square max-h-32' : 'aspect-9/16 max-h-48'}`}>
                      {doc.hero?.[`media${idx}Type`] === "video" || doc.hero?.[`media${idx}`].toLowerCase().endsWith(".mp4") || doc.hero?.[`media${idx}`].toLowerCase().includes("video") ? (
                        <CustomVideo 
                          src={doc.hero?.[`media${idx}`]} 
                          poster={doc.hero?.[`media${idx}Thumbnail`]}
                          className="w-full h-full" 
                          aspectRatio="aspect-auto"
                          autoPlay={false}
                        />
                      ) : (
                        <img 
                          src={doc.hero?.[`media${idx}`]} 
                          className="w-full h-full object-cover" 
                          alt="Preview" 
                        />
                      )}
                    </div>
                  )}
              </div>
            ))}
          </div>

          {uploadHeroIdx !== null && (
            <UploadPopup
              setClose={() => setUploadHeroIdx(null)}
              setUrl={(url) => {
                setField(`hero.media${uploadHeroIdx}`, url);
                setUploadHeroIdx(null);
              }}
              label={`Upload Hero Asset ${uploadHeroIdx}`}
              accept="image/*,video/*"
            />
          )}

          {uploadThumbnailIdx !== null && (
            <UploadPopup
              setClose={() => setUploadThumbnailIdx(null)}
              setUrl={(url) => {
                setField(`hero.media${uploadThumbnailIdx}Thumbnail`, url);
                setUploadThumbnailIdx(null);
              }}
              label={`Upload Hero Thumbnail ${uploadThumbnailIdx}`}
              accept="image/*"
            />
          )}
        </div>


        {/* Founders Vision Module */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
              <Users size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">
              Founders Vision Header
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { key: "headingLine1", label: "Line 01 (Regular)" },
              { key: "headingCrossWord", label: "Logic Accent (Crossed)" },
              { key: "headingLine2", label: "Line 02 (Regular)" },
              { key: "headingAccentWord", label: "Emphasis Accent (Bold)" },
              { key: "headingLine3", label: "Line 03 (Finish)" },
            ].map((f) => (
              <div key={f.key}>
                <label className={labelClass}>{f.label}</label>
                <input
                  className={inputClass}
                  value={doc.foundersSection?.[f.key] ?? ""}
                  onChange={(e) =>
                    setField(`foundersSection.${f.key}`, e.target.value)
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* Journey Timeline */}
        <div className={sectionClass}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
                <Milestone size={18} />
              </div>
              <h2 className="text-xl font-bold text-black font-Gilroy">
                Exponential Journey
              </h2>
            </div>
            <button
              onClick={addJourneyItem}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-100 hover:bg-gray-50 text-[10px] font-black text-black uppercase tracking-widest transition-all">
              <Plus size={14} strokeWidth={3} /> Append Era
            </button>
          </div>

          <div className="space-y-4">
            {(doc.journey?.items ?? []).map((item: JourneyItem, i: number) => (
              <div
                key={i}
                className="p-6 bg-gray-50 rounded-3xl border border-gray-100 group hover:border-black/10 transition-all">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-[10px] font-black">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xs font-black text-black uppercase tracking-widest">
                      Chronicle Entry
                    </h3>
                  </div>
                  <button
                    onClick={() => removeJourneyItem(i)}
                    className="p-2 rounded-xl bg-red-50 text-red-400 hover:bg-red-600 hover:text-white transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Chronosequence (Date)</label>
                    <input
                      className={inputClass}
                      placeholder="e.g. SEP 2024"
                      value={item.date}
                      onChange={(e) => {
                        const items = [...doc.journey.items];
                        items[i] = { ...items[i], date: e.target.value };
                        setField("journey.items", items);
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Event Identity (Title)</label>
                    <input
                      className={inputClass}
                      placeholder="e.g. Project Ignition"
                      value={item.title}
                      onChange={(e) => {
                        const items = [...doc.journey.items];
                        items[i] = { ...items[i], title: e.target.value };
                        setField("journey.items", items);
                      }}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      Visual Documentation (Image)
                    </label>
                    <div className="flex gap-3 items-center">
                      <div className="relative flex-1">
                        <ImageIcon
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
                          size={18}
                        />
                        <input
                          className={`${inputClass} pl-12`}
                          placeholder="/assets/journey/milestone.jpg"
                          value={item.image}
                          onChange={(e) => {
                            const items = [...doc.journey.items];
                            items[i] = { ...items[i], image: e.target.value };
                            setField("journey.items", items);
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setUploadJourneyIdx(i)}
                        className="flex-shrink-0 flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gray-50 hover:bg-black hover:text-white border border-gray-100 text-black text-xs font-bold transition-all">
                        <Upload size={14} strokeWidth={2.5} />
                        Upload
                      </button>
                    </div>
                    {item.image && (
                      <div className="mt-2 w-20 h-14 rounded-xl overflow-hidden border border-gray-100">
                        <img
                          src={item.image}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {uploadJourneyIdx !== null && (
            <UploadPopup
              setClose={() => setUploadJourneyIdx(null)}
              setUrl={(url) => {
                const idx = uploadJourneyIdx!;
                const items = [...doc.journey.items];
                items[idx] = { ...items[idx], image: url };
                setField("journey.items", items);
                setUploadJourneyIdx(null);
              }}
              label="Upload Journey Image"
              accept="image/*"
            />
          )}
        </div>

        {/* Vision Section */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <Sparkles size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">
              Vision Statement
            </h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className={labelClass}>Vision Heading (Line 1)</label>
              <input
                className={inputClass}
                value={doc.vision?.headingLine1 ?? ""}
                onChange={(e) =>
                  setField("vision.headingLine1", e.target.value)
                }
              />
            </div>
            <div>
              <label className={labelClass}>Vision Accent Word</label>
              <input
                className={inputClass}
                value={doc.vision?.headingAccentWord ?? ""}
                onChange={(e) =>
                  setField("vision.headingAccentWord", e.target.value)
                }
              />
            </div>
            <div>
              <label className={labelClass}>Vision Body</label>
              <textarea
                rows={3}
                className={inputClass}
                value={doc.vision?.body ?? ""}
                onChange={(e) => setField("vision.body", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Discovery Metadata (SEO) */}
        <div className={sectionClass}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 border border-violet-100">
              <ShieldCheck size={18} />
            </div>
            <h2 className="text-xl font-bold text-black font-Gilroy">
              Metadata Schema (SEO)
            </h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className={labelClass}>Discovery Title</label>
              <input
                className={inputClass}
                placeholder="Target search phrase..."
                value={doc.seo?.metaTitle ?? ""}
                onChange={(e) => setField("seo.metaTitle", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>
                Narrative Digest (Description)
              </label>
              <textarea
                rows={3}
                className={inputClass}
                placeholder="Page essence for discovery engines..."
                value={doc.seo?.metaDescription ?? ""}
                onChange={(e) =>
                  setField("seo.metaDescription", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
