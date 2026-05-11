"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Lock, Mail, ShieldCheck, Sparkles, RefreshCw } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Invalid credentials");
      } else {
        router.push("/admin/dashboard");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center px-4 font-Inter overflow-hidden relative">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-2/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative w-full max-w-sm">
        {/* Brand Identity */}
        <div className="text-center mb-10">
          <div className="mb-6">
            <h2 className="text-5xl font-bold text-black font-ClashDisplay tracking-tighter">SUP</h2>
          </div>
          <h1 className="text-xl font-bold text-black font-Gilroy tracking-widest uppercase">Admin Engine</h1>
          <p className="text-[11px] font-bold text-muted-foreground mt-2 uppercase tracking-widest flex items-center justify-center gap-2">
            <ShieldCheck size={12} className="text-emerald-500" />
            Secure Authentication Portal
          </p>
        </div>

        {/* Secure Card */}
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-2xl shadow-black/5 relative group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-focus-within:opacity-20 transition-opacity">
            <Sparkles size={40} className="text-primary-2" />
          </div>
          
          <h2 className="text-lg font-bold text-black mb-8">Authorised Access Only</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2.5 block">Identity (Email)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@sup.agency"
                  className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2.5 block">Secret (Password)</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-black text-sm font-semibold focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-100 animate-shake">
                <div className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span className="text-xs font-bold text-red-600 uppercase tracking-tight">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-2xl bg-black hover:bg-gray-800 disabled:opacity-50 text-white font-bold text-sm shadow-xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 group"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Initiate Login</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex items-center gap-6">
            <div className="h-px w-8 bg-gray-200" />
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Powered by Web Drave</p>
            <div className="h-px w-8 bg-gray-200" />
          </div>
          <p className="text-[10px] font-medium text-gray-400">
           © 2026 Webdrave Digital Agency
          </p>
        </div>
      </div>
    </div>
  );
}

