"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Building, ArrowLeft, Upload, CheckCircle, AlertCircle, Camera, Link2, Loader2 } from "lucide-react";
import Link from "next/link";
import { updateProperty, getAllPropertiesAdmin } from "@/lib/actions";
import { UNIQUE_COUNTRIES } from "@/constants/countries";
import { useLanguage } from "@/context/LanguageContext";

export default function EditPropertyPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [imgMode, setImgMode] = useState<"url" | "file">("url");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const CATEGORIES = [t.all_prop_cat_premium, t.all_prop_cat_penthouse, t.all_prop_cat_smart, t.all_prop_cat_sea, t.all_prop_cat_office, t.all_prop_cat_land];
  const STATUS_OPTIONS = ["satilir", "kiraye"];

  const [formData, setFormData] = useState({
    title: "",
    category: CATEGORIES[0],
    status: "satilir",
    city: "",
    country: t.word_azerbaijan,
    price: "",
    beds: "0",
    baths: "0",
    area: "0",
    img: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg"
  });

  useEffect(() => {
    const fetchData = async () => {
      const res = await getAllPropertiesAdmin();
      if (res.success && res.properties) {
        const item = res.properties.find((p: any) => String(p.id) === id);
        if (item) {
          setFormData({
            title: item.title || "",
            category: item.category || CATEGORIES[0],
            status: item.status || t.word_sale,
            city: item.city || "",
            country: item.country || t.word_azerbaijan,
            price: String(item.price || ""),
            beds: String(item.beds || "0"),
            baths: String(item.baths || "0"),
            area: String(item.area || "0"),
            img: item.img || "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg"
          });
        } else {
          setError("Məhsul tapılmadı.");
        }
      } else {
        setError(res.error || "Yüklənərkən xəta baş verdi.");
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.title || !formData.city || !formData.price || !formData.img) {
      setError(t.admin_add_fill_error);
      return;
    }

    setSaving(true);
    try {
      const res = await updateProperty(id, {
        title: formData.title,
        category: formData.category,
        status: formData.status,
        city: formData.city,
        country: formData.country,
        price: parseInt(formData.price) || 0,
        beds: parseInt(formData.beds) || 0,
        baths: parseInt(formData.baths) || 0,
        area: parseInt(formData.area) || 0,
        img: formData.img,
      });
      if (res.success) {
        setSuccess(true);
        setTimeout(() => router.push("/dashboard/properties"), 2000);
      } else {
        setError(res.error || t.toast_error);
      }
    } catch {
      setError(t.admin_add_server_error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-8 lg:p-12 max-w-4xl mx-auto">
      <header className="mb-12">
        <Link href="/dashboard/properties" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold">{t.admin_add_back}</span>
        </Link>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-black text-white tracking-tight flex items-center gap-4">
          <Building className="w-10 h-10 text-amber-500" /> Məhsulu Redaktə Et
        </motion.h1>
      </header>

      {success ? (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-20 text-center shadow-2xl">
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-black text-white mb-2">Məhsul yeniləndi</h2>
          <p className="text-slate-400 font-medium">Məlumatlar uğurla yeniləndi.</p>
        </motion.div>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-black/30 border border-white/5 rounded-3xl p-8 shadow-2xl space-y-8"
        >
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 font-bold">
              <AlertCircle className="w-5 h-5" /> {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">{t.admin_add_label_title}</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder={t.admin_add_ph_title}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500 transition-all font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">{t.admin_add_label_cat}</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all font-bold appearance-none cursor-pointer"
              >
                {CATEGORIES.map(c => <option key={c} value={c} className="bg-[#0a0a09]">{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">{t.admin_add_label_status}</label>
             <div className="flex gap-4 p-1 bg-black/40 border border-white/10 rounded-2xl">
                         {STATUS_OPTIONS.map(s => (
                           <button
                             key={s}
                             type="button"
                             onClick={() => setFormData({...formData, status: s})}
                             className={`flex-1 py-3 rounded-xl font-bold transition-all ${formData.status === s ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}
                           >
                             {s === "satilir" ? t.word_sale : t.word_rent}
                           </button>
                         ))}
                      </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">{t.admin_add_label_price}</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                placeholder={t.admin_add_ph_price}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">{t.admin_add_label_country}</label>
              <select
                value={formData.country}
                onChange={(e) => setFormData({...formData, country: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all font-bold appearance-none cursor-pointer"
              >
                {UNIQUE_COUNTRIES.map(c => <option key={c} value={c} className="bg-[#0a0a09]">{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">{t.admin_add_label_city}</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                placeholder={t.admin_add_ph_city}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all font-bold"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 md:col-span-2">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 text-center">{t.admin_add_label_beds}</label>
                <input
                  type="number"
                  value={formData.beds}
                  onChange={(e) => setFormData({...formData, beds: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-center focus:border-amber-500 font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 text-center">{t.admin_add_label_baths}</label>
                <input
                  type="number"
                  value={formData.baths}
                  onChange={(e) => setFormData({...formData, baths: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-center focus:border-amber-500 font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 text-center">{t.admin_add_label_area}</label>
                <input
                  type="number"
                  value={formData.area}
                  onChange={(e) => setFormData({...formData, area: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-center focus:border-amber-500 font-bold"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 text-center">{t.admin_add_label_img}</label>
              <div className="flex gap-2 mb-4 p-1 bg-black/40 border border-white/10 rounded-2xl">
                <button type="button" onClick={() => setImgMode("url")} className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${imgMode === 'url' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}>
                  <Link2 className="w-3.5 h-3.5" /> URL
                </button>
                <button type="button" onClick={() => setImgMode("file")} className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${imgMode === 'file' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}>
                  <Camera className="w-3.5 h-3.5" /> Cihazdan
                </button>
              </div>
              {imgMode === "url" ? (
                <div className="relative">
                  <Upload className="w-5 h-5 absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={formData.img.startsWith("data:") ? "" : formData.img}
                    onChange={(e) => setFormData({...formData, img: e.target.value})}
                    placeholder={t.admin_add_ph_img}
                    className="w-full bg-black/40 border border-white/10 rounded-2xl pl-16 pr-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all font-bold text-sm"
                  />
                </div>
              ) : (
                <div className="flex items-center gap-5">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-28 h-28 flex-shrink-0 rounded-3xl bg-black/40 border-2 border-dashed border-white/10 hover:border-amber-500/50 flex flex-col items-center justify-center overflow-hidden relative group cursor-pointer transition-all active:scale-95"
                  >
                    {formData.img.startsWith("data:") ? (
                      <img src={formData.img} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="w-7 h-7 text-slate-600 group-hover:text-amber-500 transition-colors" />
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="text-[10px] uppercase font-black text-white tracking-widest">Dəyiş</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-black text-slate-300">Qalereyadan seçin</p>
                    <p className="text-xs text-slate-500 mt-1 font-medium">Format: JPG, PNG. Yalnız yüksək keyfiyyətli şəkillər.</p>
                    {formData.img.startsWith("data:") && (
                      <button type="button" onClick={() => setFormData({...formData, img: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg"})} className="mt-2 text-[10px] font-black text-red-400 hover:text-red-300 uppercase tracking-widest">Sil</button>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setFormData({...formData, img: reader.result as string});
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                </div>
              )}
              <p className="mt-2 text-xs text-slate-600 italic">{t.admin_add_img_note}</p>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-5 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-black text-xl rounded-2xl shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-3"
          >
            {saving ? (
              <div className="w-6 h-6 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Yadda saxla"
            )}
          </button>
        </motion.form>
      )}
    </div>
  );
}
