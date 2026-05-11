"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Save, RefreshCw, Upload, Image as ImageIcon, Briefcase, PlusCircle, CheckCircle2, Circle } from "lucide-react";
import UploadPopup from "@/components/admin/UploadPopup";
import BentoFlipCard from "@/components/small/BentoFlipCard";

interface FrontImage {
    src: string;
    alt: string;
    className: string;
}

interface ShowcaseItem {
    _id?: string;
    title: string;
    category: string;
    badge: string;
    description: string;
    accentColor: string;
    sticker1?: string;
    sticker2?: string;
    frontImages: FrontImage[];
    backImages: string[];
    order?: number;
    status: string;
}

const EMPTY_SHOWCASE: ShowcaseItem = {
    title: "",
    category: "",
    badge: "",
    description: "",
    accentColor: "#7E3BED",
    sticker1: "BRAND DESIGN",
    sticker2: "LOGO DESIGN",
    frontImages: [],
    backImages: [],
    status: "published",
};

export default function ShowcaseAdmin() {
    const [items, setItems] = useState<ShowcaseItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState<ShowcaseItem>(EMPTY_SHOWCASE);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    
    // For UploadPopup
    const [uploadConfig, setUploadConfig] = useState<{
        type: 'front' | 'back' | null;
        index: number | null;
    }>({ type: null, index: null });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/showcase");
            if (!res.ok) throw new Error("Failed to fetch");
            const data = await res.json();
            setItems(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error("Failed to load showcase items", e);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            if (!formData.title || !formData.category) {
                alert("Title and category are required");
                setSaving(false);
                return;
            }

            const method = editingId && editingId !== "new" ? "PUT" : "POST";
            const url = editingId && editingId !== "new" ? `/api/admin/showcase/${editingId}` : "/api/admin/showcase";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to save");

            // Revalidate data if you have revalidation endpoint
            // await fetch("/api/revalidate?tag=showcase", { method: "POST" });
            
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
            setEditingId(null);
            setFormData(EMPTY_SHOWCASE);
            fetchItems();
        } catch (e) {
            console.error("Failed to save showcase item", e);
            alert("Failed to save showcase item");
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (item: ShowcaseItem) => {
        setFormData(item);
        setEditingId(item._id || null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const startNew = () => {
        setFormData(EMPTY_SHOWCASE);
        setEditingId("new");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            const res = await fetch(`/api/admin/showcase/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete");
            fetchItems();
        } catch {
            alert("Failed to delete");
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData(EMPTY_SHOWCASE);
    };

    const addFrontImage = () => {
        if (formData.frontImages.length >= 2) return;
        setFormData({
            ...formData,
            frontImages: [
                ...formData.frontImages,
                { src: "", alt: "", className: "" },
            ],
        });
    };

    const removeFrontImage = (idx: number) => {
        setFormData({
            ...formData,
            frontImages: formData.frontImages.filter((_, i) => i !== idx),
        });
    };

    const updateFrontImage = (idx: number, field: keyof FrontImage, value: string) => {
        const updated = [...formData.frontImages];
        updated[idx] = { ...updated[idx], [field]: value };
        setFormData({ ...formData, frontImages: updated });
    };

    const addBackImage = () => {
        if (formData.backImages.length >= 4) return;
        setFormData({
            ...formData,
            backImages: [...formData.backImages, ""],
        });
    };

    const removeBackImage = (idx: number) => {
        setFormData({
            ...formData,
            backImages: formData.backImages.filter((_, i) => i !== idx),
        });
    };

    const updateBackImage = (idx: number, value: string) => {
        const updated = [...formData.backImages];
        updated[idx] = value;
        setFormData({ ...formData, backImages: updated });
    };

    const I = "w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300";
    const L = "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block";

    return (
        <div className="p-6 lg:p-12 max-w-6xl mx-auto font-Inter pb-24">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="px-2 py-0.5 rounded-md bg-purple-50 text-[10px] font-bold text-purple-600 uppercase tracking-widest">
                            Portfolio
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-black font-Gilroy">Showcase Grid</h1>
                    <p className="text-muted-foreground text-sm font-medium mt-1">
                        Manage your <span className="text-black font-bold">{items.length}</span> showcase works.
                    </p>
                </div>
                <button
                    onClick={startNew}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-black hover:bg-gray-800 text-white text-sm font-bold shadow-xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
                    <PlusCircle size={18} strokeWidth={3} />
                    <span>Add New Showcase</span>
                </button>
            </div>

            {/* Form Modal / Inline Editor */}
            {editingId && (
                <div className="mb-12 bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-2xl shadow-black/5 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Briefcase size={80} className="text-black" />
                    </div>
                    
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 border border-purple-200">
                            <Briefcase size={18} />
                        </div>
                        <h2 className="text-xl font-bold text-black font-Gilroy">
                            {editingId === "new" ? "New Showcase" : "Edit Showcase"}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div>
                            <label className={L}>Project Title</label>
                            <input
                                className={I}
                                placeholder="e.g. Design"
                                value={formData.title}
                                onChange={(e) =>
                                    setFormData({ ...formData, title: e.target.value })
                                }
                            />
                        </div>
                        <div>
                            <label className={L}>Category</label>
                            <input
                                className={I}
                                placeholder="e.g. Branding"
                                value={formData.category}
                                onChange={(e) =>
                                    setFormData({ ...formData, category: e.target.value })
                                }
                            />
                        </div>
                        <div>
                            <label className={L}>Badge Label</label>
                            <input
                                className={I}
                                placeholder="e.g. PACKAGING"
                                value={formData.badge}
                                onChange={(e) =>
                                    setFormData({ ...formData, badge: e.target.value })
                                }
                            />
                        </div>
                        <div>
                            <label className={L}>Status</label>
                            <select
                                className={I}
                                value={formData.status}
                                onChange={(e) =>
                                    setFormData({ ...formData, status: e.target.value })
                                }>
                                <option value="published">Published</option>
                                <option value="draft">Draft</option>
                            </select>
                        </div>
                        <div>
                            <label className={L}>Sticker 1 Text</label>
                            <input
                                className={I}
                                placeholder="e.g. BRAND DESIGN"
                                value={formData.sticker1 ?? "BRAND DESIGN"}
                                onChange={(e) =>
                                    setFormData({ ...formData, sticker1: e.target.value })
                                }
                            />
                        </div>
                        <div>
                            <label className={L}>Sticker 2 Text</label>
                            <input
                                className={I}
                                placeholder="e.g. LOGO DESIGN"
                                value={formData.sticker2 ?? "LOGO DESIGN"}
                                onChange={(e) =>
                                    setFormData({ ...formData, sticker2: e.target.value })
                                }
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className={L}>Brief Description</label>
                            <textarea
                                rows={3}
                                className={I}
                                placeholder="Detailed description..."
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({ ...formData, description: e.target.value })
                                }
                            />
                        </div>
                        <div>
                            <label className={L}>Accent Color</label>
                            <div className="flex gap-3 h-[48px] items-center">
                                <input
                                    type="color"
                                    value={formData.accentColor}
                                    onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                                    className="w-16 h-full rounded-2xl cursor-pointer border-0 bg-transparent"
                                />
                                <input
                                    type="text"
                                    value={formData.accentColor}
                                    onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                                    className={I}
                                    style={{ margin: 0 }}
                                />
                            </div>
                        </div>
                        
                        {/* Front Images */}
                        <div className="md:col-span-2 mt-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xs font-black text-black uppercase tracking-widest">Front Images (Max 2)</h3>
                                {formData.frontImages.length < 2 && (
                                    <button
                                        type="button"
                                        onClick={addFrontImage}
                                        className="text-xs bg-black text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-colors font-bold flex items-center gap-1"
                                    >
                                        <Plus size={14} /> Add Front Image
                                    </button>
                                )}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {formData.frontImages.map((img, idx) => (
                                    <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-200 relative">
                                        <button
                                            type="button"
                                            onClick={() => removeFrontImage(idx)}
                                            className="absolute top-2 right-2 text-red-500 hover:text-red-700 bg-red-50 p-1.5 rounded-lg"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                        
                                        <label className={L}>Image URL</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={img.src}
                                                onChange={(e) => updateFrontImage(idx, "src", e.target.value)}
                                                placeholder="https://..."
                                                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs font-semibold focus:outline-none focus:border-black mb-3"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setUploadConfig({ type: 'front', index: idx })}
                                                className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                                            >
                                                <Upload size={16} />
                                            </button>
                                        </div>
                                        
                                        {img.src && (
                                            <div className="mb-3 h-24 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                                                <img src={img.src} alt="Preview" className="h-full w-auto object-cover" />
                                            </div>
                                        )}
                                        
                                        <label className={L}>Alt Text</label>
                                        <input
                                            type="text"
                                            value={img.alt}
                                            onChange={(e) => updateFrontImage(idx, "alt", e.target.value)}
                                            placeholder="Alt description"
                                            className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs font-semibold focus:outline-none focus:border-black mb-3"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Back Images */}
                        <div className="md:col-span-2 mt-2 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xs font-black text-black uppercase tracking-widest">Back Images (Max 4)</h3>
                                {formData.backImages.length < 4 && (
                                    <button
                                        type="button"
                                        onClick={addBackImage}
                                        className="text-xs bg-black text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-colors font-bold flex items-center gap-1"
                                    >
                                        <Plus size={14} /> Add Back Image
                                    </button>
                                )}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {formData.backImages.map((url, idx) => (
                                    <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-200 relative group">
                                        <button
                                            type="button"
                                            onClick={() => removeBackImage(idx)}
                                            className="absolute top-2 right-2 text-red-500 hover:text-red-700 bg-red-50 p-1.5 rounded-lg z-10"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                        
                                        <div className="flex gap-2 mb-3 mt-6">
                                            <input
                                                type="text"
                                                value={url}
                                                onChange={(e) => updateBackImage(idx, e.target.value)}
                                                placeholder="https://..."
                                                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs font-semibold focus:outline-none focus:border-black"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setUploadConfig({ type: 'back', index: idx })}
                                                className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                                            >
                                                <Upload size={16} />
                                            </button>
                                        </div>
                                        
                                        <div className="h-32 rounded-xl overflow-hidden bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center relative">
                                            {url ? (
                                                <img src={url} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <ImageIcon size={24} className="text-gray-300" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                    
                    {uploadConfig.type && (
                        <UploadPopup
                            setClose={() => setUploadConfig({ type: null, index: null })}
                            setUrl={(url) => {
                                if (uploadConfig.type === 'front' && uploadConfig.index !== null) {
                                    updateFrontImage(uploadConfig.index, "src", url);
                                } else if (uploadConfig.type === 'back' && uploadConfig.index !== null) {
                                    updateBackImage(uploadConfig.index, url);
                                }
                                setUploadConfig({ type: null, index: null });
                            }}
                            label="Upload Image"
                        />
                    )}

                    <div className="flex gap-4">
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-60 text-white text-sm font-bold shadow-2xl shadow-black/20 transition-all active:scale-[0.98]">
                            {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} strokeWidth={2.5} />}
                            <span>{saved ? "Saved!" : "Commit Showcase"}</span>
                        </button>
                        <button
                            onClick={handleCancel}
                            className="px-8 py-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-black text-sm font-bold transition-all border border-gray-100">
                            Discard Changes
                        </button>
                    </div>
                </div>
            )}

            {/* List Display */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 grayscale opacity-50">
                    <RefreshCw className="animate-spin text-gray-400 mb-4" size={32} />
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Loading Items...</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
                    {items.map((item, idx) => (
                        <div
                            key={item._id}
                            className="flex flex-col gap-5 group items-center"
                        >
                            <div className="relative w-full flex justify-center">
                                {/* Status Indicator */}
                                <div className="absolute -top-3 -right-3 z-30">
                                    {item.status === "published" ? (
                                        <div className="bg-white rounded-full p-1 shadow-lg border border-green-100" title="Published">
                                            <CheckCircle2 size={24} className="text-green-500" />
                                        </div>
                                    ) : (
                                        <div className="bg-white rounded-full p-1 shadow-lg border border-gray-100" title="Draft">
                                            <Circle size={24} className="text-gray-300" />
                                        </div>
                                    )}
                                </div>

                                <BentoFlipCard 
                                    {...item} 
                                    accentColor={idx % 2 === 0 ? "#985AFF" : "#B6F65B"} 
                                />
                            </div>

                            <div className="flex items-center gap-2 w-full max-w-[320px]">
                                <button
                                    onClick={() => handleEdit(item)}
                                    className="flex-1 py-3.5 rounded-2xl bg-black text-white hover:bg-gray-800 font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-xl shadow-black/10 active:scale-95"
                                >
                                    <Edit2 size={14} /> Edit Item
                                </button>
                                <button
                                    onClick={() => handleDelete(item._id || "")}
                                    className="p-3.5 rounded-2xl bg-white hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all flex items-center justify-center border border-gray-100 hover:border-red-100 shadow-sm active:scale-95"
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

