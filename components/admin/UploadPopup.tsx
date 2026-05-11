"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Upload,
  X,
  AlertCircle,
  Image as ImageIcon,
  Video,
  CloudUpload,
  Library,
  Loader2
} from "lucide-react";

interface UploadPopupProps {
  setClose: () => void;
  setUrl: (url: string) => void;
  accept?: string; // e.g. "image/*" or "image/*,video/*"
  label?: string;  // optional header label
}

type UploadState = "idle" | "uploading" | "error";

interface IMedia {
  _id: string;
  url: string;
  resource_type: string;
  filename?: string;
}

export default function UploadPopup({
  setClose,
  setUrl,
  accept = "image/*,video/*",
  label = "Upload Media",
}: UploadPopupProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [activeTab, setActiveTab] = useState<"upload" | "gallery">("upload");
  
  // Upload State
  const [state, setState] = useState<UploadState>("idle");
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [dragging, setDragging] = useState(false);
  
  // File info for progress display
  const [uploadingFile, setUploadingFile] = useState<File | null>(null);
  
  // Gallery State
  const [galleryItems, setGalleryItems] = useState<IMedia[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingGallery, setLoadingGallery] = useState(false);

  const uploadFile = useCallback(async (file: File) => {
    // Validate file size (warn if over 500MB)
    const maxSize = 500 * 1024 * 1024; // 500MB
    if (file.size > maxSize) {
      setErrorMsg(`File size exceeds 500MB limit (${(file.size / 1024 / 1024).toFixed(2)}MB). Please compress the video.`);
      setState("error");
      return;
    }

    setState("uploading");
    setProgress(0);
    setErrorMsg("");
    setUploadingFile(file);

    try {
      // 1. Get Signature
      const signRes = await fetch("/api/upload/sign", { method: "POST" });
      const signData = await signRes.json();
      if (!signRes.ok) throw new Error("Failed to get upload signature");

      // 2. Upload to Cloudinary Directly
      const isVideo = file.type.startsWith("video/");
      const resourceType = isVideo ? "video" : "image";
      
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signData.api_key);
      formData.append("timestamp", signData.timestamp.toString());
      formData.append("signature", signData.signature);
      formData.append("folder", signData.folder);

      const xhr = new XMLHttpRequest();
      xhr.open("POST", `https://api.cloudinary.com/v1_1/${signData.cloud_name}/${resourceType}/upload`, true);

      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const pct = (e.loaded / e.total) * 95; // Go to 95% while uploading
          setProgress(pct);
        }
      };

      const uploadPromise = new Promise<any>((resolve, reject) => {
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            reject(new Error("Cloudinary upload failed"));
          }
        };
        xhr.onerror = () => reject(new Error("Network error during upload"));
      });

      xhr.send(formData);
      const cloudinaryData = await uploadPromise;
      setProgress(98);

      // 3. Save to our Database
      const saveRes = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: cloudinaryData.secure_url,
          public_id: cloudinaryData.public_id,
          resource_type: cloudinaryData.resource_type,
          format: cloudinaryData.format,
          bytes: cloudinaryData.bytes,
          filename: file.name
        }),
      });

      if (!saveRes.ok) throw new Error("Cloudinary upload succeeded, but failed to save record to database");

      const finalData = await saveRes.json();
      setProgress(100);
      
      // Instantly set the url and close
      setUrl(finalData.url);
      setClose();
      
    } catch (e: any) {
      console.error("Upload Error:", e);
      setErrorMsg(e?.message || "Upload failed");
      setState("error");
    }
  }, [setUrl, setClose]);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    uploadFile(files[0]);
  };

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [uploadFile]
  );

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const onDragLeave = () => setDragging(false);

  const fetchGallery = async (pageNum: number, isInitial = false) => {
    setLoadingGallery(true);
    try {
      const res = await fetch(`/api/admin/media?page=${pageNum}&limit=20`);
      const data = await res.json();
      if (data.media) {
        if (isInitial) {
          setGalleryItems(data.media);
        } else {
          setGalleryItems((prev) => [...prev, ...data.media]);
        }
        setHasMore(data.page < data.pages);
      }
    } catch (err) {
      console.error(err);
    }
    setLoadingGallery(false);
  };

  // Switch to gallery: load images
  useEffect(() => {
    if (activeTab === "gallery" && galleryItems.length === 0) {
      fetchGallery(1, true);
    }
  }, [activeTab]);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 20 && !loadingGallery && hasMore) {
        setPage((prev) => {
          const next = prev + 1;
          fetchGallery(next, false);
          return next;
        });
      }
    }
  };

  const handleRetry = () => {
    setState("idle");
    setProgress(0);
    setErrorMsg("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && setClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={setClose} />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-black/10 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-8 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-2/10 flex items-center justify-center text-primary-2 border border-primary-2/20">
              <CloudUpload size={18} />
            </div>
            <div>
              <p className="text-lg font-bold text-black font-Gilroy">{label}</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                Image or Video
              </p>
            </div>
          </div>
          <button
            onClick={setClose}
            className="w-9 h-9 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-black transition-all"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-8 pb-4 flex gap-4 border-b border-gray-100 mb-4">
          <button 
            onClick={() => setActiveTab("upload")}
            className={`flex items-center gap-2 pb-2 text-sm font-bold transition-all border-b-2 ${activeTab === "upload" ? "border-black text-black" : "border-transparent text-gray-400 hover:text-gray-600"}`}
          >
            <Upload size={16} />
            Upload New
          </button>
          <button 
            onClick={() => setActiveTab("gallery")}
            className={`flex items-center gap-2 pb-2 text-sm font-bold transition-all border-b-2 ${activeTab === "gallery" ? "border-black text-black" : "border-transparent text-gray-400 hover:text-gray-600"}`}
          >
            <Library size={16} />
            Gallery
          </button>
        </div>

        {activeTab === "upload" && (
          <div className="px-8 pb-8 space-y-5">
            {/* Drop Zone — shown when idle or on retry */}
            {state === "idle" && (
              <div
                onDrop={onDrop}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`
                  relative flex flex-col items-center justify-center gap-4 
                  py-12 rounded-3xl border-2 border-dashed cursor-pointer
                  transition-all duration-300 group
                  ${dragging
                    ? "border-black bg-gray-50 scale-[0.99]"
                    : "border-gray-200 hover:border-gray-400 hover:bg-gray-50/50"
                  }
                `}
              >
                <div
                  className={`
                    w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
                    ${dragging ? "bg-black text-white scale-110" : "bg-gray-50 text-gray-300 group-hover:bg-gray-100 group-hover:text-gray-400"}
                  `}
                >
                  <Upload size={28} strokeWidth={1.5} />
                </div>
                <div className="text-center">
                  <p className="text-base font-bold text-black font-Gilroy">
                    {dragging ? "Drop it here!" : "Drop file to upload"}
                  </p>
                  <p className="text-sm text-muted-foreground font-medium mt-1">
                    or{" "}
                    <span className="text-black font-bold underline underline-offset-2">
                      browse from your device
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <ImageIcon size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">
                    JPG · PNG · GIF · WebP · SVG
                  </span>
                  <Video size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">
                    MP4 · WebM · MOV · AVI
                  </span>
                </div>

                <div className="text-[9px] font-semibold text-gray-400 text-center mt-2 px-4">
                  Supports files up to 500MB. For best experience, keep videos under 100MB.
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept={accept}
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
              </div>
            )}

            {/* Error Banner */}
            {state === "error" && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
                <p className="text-sm font-bold text-red-600 flex-1">{errorMsg}</p>
                <button
                  onClick={handleRetry}
                  className="text-[10px] font-black uppercase tracking-widest text-red-400 hover:text-red-700 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Uploading State */}
            {state === "uploading" && (
              <div className="space-y-5">
                <div className="flex items-center justify-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
                  <Loader2 className="animate-spin text-black" size={32} />
                </div>

                {uploadingFile && (
                  <div className="text-sm text-gray-600 text-center">
                    <p className="font-medium">{uploadingFile.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {(uploadingFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                )}

                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      {progress >= 90 ? "Processing on Cloudinary..." : "Uploading to Cloudinary"}
                    </span>
                    <span className="text-[10px] font-black text-black">{progress >= 90 ? "Almost done" : `${Math.round(progress)}%`}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-black rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === "gallery" && (
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="px-8 pb-8 max-h-[50vh] overflow-y-auto"
          >
            {galleryItems.length === 0 && !loadingGallery ? (
              <div className="text-center py-12 text-gray-400 font-medium">
                No uploaded media yet.
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {galleryItems.map((item) => (
                  <div 
                    key={item._id}
                    onClick={() => {
                      setUrl(item.url);
                      setClose();
                    }}
                    className="relative group cursor-pointer aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 hover:border-black transition-all"
                  >
                    {item.resource_type === "video" ? (
                      <video 
                        src={item.url} 
                        className="w-full h-full object-cover" 
                        muted 
                        loop 
                        onMouseEnter={(e) => e.currentTarget.play()}
                        onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
                      />
                    ) : (
                      <img 
                        src={item.url} 
                        alt="Gallery Image" 
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 bg-white text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                        Select
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {loadingGallery && (
              <div className="flex justify-center py-6">
                <Loader2 className="animate-spin text-gray-400" size={24} />
              </div>
            )}
            {!hasMore && galleryItems.length > 0 && (
              <div className="text-center py-4 text-xs font-bold text-gray-300 uppercase tracking-widest">
                End of Gallery
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
