"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Users, Building, Car, ArrowUpRight, CheckCircle2, DollarSign, Activity, TrendingUp, ShieldCheck, Download, Clock, Briefcase, Handshake, Home, Star } from "lucide-react";
import { getAdminStats } from "../../lib/actions";
import { useLanguage } from "@/context/LanguageContext";

export default function AdminDashboardPage() {
   const { t } = useLanguage();
   const [stats, setStats] = useState<any>({
     totalUsers: 0, totalRevenue: 0, totalProps: 0, totalTrans: 0,
     totalOrders: 0, pendingPartnerRequests: 0, pendingApplications: 0,
     recentOrders: [], recentProperties: [], recentVehicles: [],
   });
   const [loading, setLoading] = useState(true);

   useEffect(() => {
     const loadData = async () => {
       const res = await getAdminStats();
       if (res.success && res.stats) setStats(res.stats);
       setLoading(false);
     };
     loadData();
   }, []);

   const isSale = (status: string) => status === "Satış" || status === "Sale" || status === "satilir";

   const statCards = [
     { label: "Gəlir", value: `$${(stats.totalRevenue || 0).toLocaleString()}`, icon: <DollarSign className="w-6 h-6 text-emerald-500" />, color: "emerald" },
     { label: "İstifadəçilər", value: (stats.totalUsers || 0).toLocaleString(), icon: <Users className="w-6 h-6 text-[#006B8A]" />, color: "cyan" },
     { label: "Əmlak", value: (stats.totalProps || 0).toLocaleString(), icon: <Building className="w-6 h-6 text-amber-500" />, color: "amber" },
     { label: "Nəqliyyat", value: (stats.totalTrans || 0).toLocaleString(), icon: <Car className="w-6 h-6 text-rose-500" />, color: "rose" },
   ];

   const pendingCards = [
     { label: "Partnyor müraciətləri", value: stats.pendingPartnerRequests || 0, icon: <Handshake className="w-5 h-5" />, href: "/dashboard/partnerships", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
     { label: "İş müraciətləri", value: stats.pendingApplications || 0, icon: <Briefcase className="w-5 h-5" />, href: "/dashboard/applications", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
   ];

   if (loading) {
     return (
       <div className="p-4 sm:p-8 lg:p-12 flex items-center justify-center min-h-screen">
         <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#00A3CC]" />
       </div>
     );
   }

   return (
      <div className="p-4 sm:p-8 lg:p-12">
         
         <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
            <div>
               <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
                 {t.admin_title}
               </motion.h1>
               <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-sm sm:text-base text-slate-400 font-medium tracking-wide">
                 {t.admin_subtitle}
               </motion.p>
            </div>
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-full px-5 py-2">
               <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[10px] sm:text-sm font-bold text-white uppercase tracking-widest">{t.admin_live_data}</span>
            </div>
         </header>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((card, i) => (
               <motion.div 
                 key={i} 
                 initial={{ opacity: 0, scale: 0.95 }} 
                 animate={{ opacity: 1, scale: 1 }} 
                 transition={{ delay: i * 0.1 }}
                 className="bg-black/30 border border-white/5 rounded-3xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors shadow-2xl"
               >
                 <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5">
                     {card.icon}
                   </div>
                 </div>
                 <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">{card.label}</h4>
                 <h2 className="text-3xl font-black text-white">{card.value}</h2>
               </motion.div>
            ))}
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
           {pendingCards.map((card, i) => (
             <Link key={i} href={card.href}>
               <motion.div
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.3 + i * 0.1 }}
                 className={`flex items-center gap-4 p-5 rounded-2xl border ${card.color} hover:brightness-110 transition-all`}
               >
                 <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>{card.icon}</div>
                 <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{card.label}</p>
                   <p className={`text-2xl font-black ${card.value > 0 ? 'text-white' : 'text-slate-500'}`}>
                     {card.value} {card.value > 0 ? 'gözləyən' : ''}
                   </p>
                 </div>
                 <ArrowUpRight className="w-5 h-5 ml-auto text-slate-500" />
               </motion.div>
             </Link>
           ))}
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="col-span-1 lg:col-span-2 bg-black/30 border border-white/5 rounded-3xl p-8 relative overflow-hidden shadow-2xl flex flex-col min-h-[400px]">
               <div className="flex justify-between items-center mb-8">
                 <h3 className="text-lg font-black text-white uppercase tracking-widest flex items-center gap-3">
                   <Activity className="w-5 h-5 text-red-500" /> Son Sifarişlər
                 </h3>
                 <Link href="/dashboard/orders" className="text-sm font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                   Hamısı <ArrowUpRight className="w-4 h-4"/>
                 </Link>
               </div>
               
               {stats.recentOrders && stats.recentOrders.length > 0 ? (
                  <div className="overflow-x-auto overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    <table className="w-full text-left min-w-[500px]">
                      <thead>
                        <tr className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-white/5">
                           <th className="pb-4">Məhsul</th>
                           <th className="pb-4">Tip</th>
                           <th className="pb-4">Məbləğ</th>
                           <th className="pb-4">Tarix</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {stats.recentOrders.map((order: any, idx: number) => (
                           <tr key={idx} className="group hover:bg-white/5 transition-colors">
                             <td className="py-4">
                                <span className="text-sm font-black text-white truncate max-w-[180px] block">{order.title}</span>
                             </td>
                             <td className="py-4">
                                <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${order.type === 'Satinalma' || order.type === 'Icare' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'}`}>
                                   {order.type === 'Satinalma' ? 'Alış' : 'İcarə'}
                                </span>
                             </td>
                             <td className="py-4 font-black text-white text-sm">${(order.total_price || 0).toLocaleString()}</td>
                             <td className="py-4 text-xs text-slate-500 font-mono">{new Date(order.created_at).toLocaleDateString()}</td>
                           </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
               ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-16 opacity-30">
                    <Clock className="w-12 h-12 mb-4" />
                    <p className="text-sm font-bold uppercase tracking-widest">Sifariş yoxdur</p>
                    <p className="text-xs mt-1">Hələ heç bir sifariş verilməyib</p>
                  </div>
               )}
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="bg-black/30 border border-white/5 rounded-3xl p-8 shadow-2xl flex flex-col min-h-[400px]">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-black text-white uppercase tracking-widest flex items-center gap-3">
                   <Star className="w-5 h-5 text-amber-500" /> Son Əmlaklar
                 </h3>
                 <Link href="/dashboard/properties" className="text-sm font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                   Hamısı <ArrowUpRight className="w-4 h-4"/>
                 </Link>
               </div>
               <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                 {stats.recentProperties && stats.recentProperties.length > 0 ? (
                   stats.recentProperties.map((p: any, i: number) => (
                     <Link key={i} href={`/property/${p.id}`} className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5">
                       <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                         <img src={p.img} alt="" className="w-full h-full object-cover" />
                       </div>
                       <div className="flex-1 min-w-0">
                         <p className="text-sm font-black text-white truncate">{p.title}</p>
                         <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{p.city}, {p.country}</p>
                       </div>
                       <div className="text-right flex-shrink-0">
                         <p className="text-sm font-black text-white">${(p.price || 0).toLocaleString()}</p>
                         <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${isSale(p.status) ? 'text-emerald-400' : 'text-[#00A3CC]'}`}>
                           {isSale(p.status) ? 'Satılır' : 'Kirayə'}
                         </span>
                       </div>
                     </Link>
                   ))
                 ) : (
                   <div className="flex items-center justify-center h-full text-slate-500 text-sm">Əmlak yoxdur</div>
                 )}
               </div>
            </motion.div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-black/30 border border-white/5 rounded-3xl p-8 shadow-2xl flex flex-col min-h-[350px]">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-black text-white uppercase tracking-widest flex items-center gap-3">
                   <Car className="w-5 h-5 text-rose-500" /> Son Nəqliyyat
                 </h3>
                 <Link href="/dashboard/transports" className="text-sm font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                   Hamısı <ArrowUpRight className="w-4 h-4"/>
                 </Link>
               </div>
               <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                 {stats.recentVehicles && stats.recentVehicles.length > 0 ? (
                   stats.recentVehicles.map((v: any, i: number) => (
                     <Link key={i} href={`/transport/${v.id}`} className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5">
                       <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                         <img src={v.img} alt="" className="w-full h-full object-cover" />
                       </div>
                       <div className="flex-1 min-w-0">
                         <p className="text-sm font-black text-white truncate">{v.title}</p>
                         <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{v.city}, {v.country}</p>
                       </div>
                       <div className="text-right flex-shrink-0">
                         <p className="text-sm font-black text-white">${(v.price || 0).toLocaleString()}</p>
                         <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${isSale(v.status) ? 'text-emerald-400' : 'text-purple-400'}`}>
                           {isSale(v.status) ? 'Satılır' : 'Kirayə'}
                         </span>
                       </div>
                     </Link>
                   ))
                 ) : (
                   <div className="flex items-center justify-center h-full text-slate-500 text-sm">Nəqliyyat yoxdur</div>
                 )}
               </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="bg-black/30 border border-white/5 rounded-3xl p-8 shadow-2xl flex flex-col min-h-[350px] lg:col-span-2">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-black text-white uppercase tracking-widest flex items-center gap-3">
                   <ShieldCheck className="w-5 h-5 text-emerald-500" /> Sistem Statusu
                 </h3>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                 <div className="bg-emerald-500/5 border border-emerald-500/10 p-5 rounded-2xl">
                   <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Server</p>
                   <p className="text-lg font-black text-emerald-400 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Online</p>
                 </div>
                 <div className="bg-emerald-500/5 border border-emerald-500/10 p-5 rounded-2xl">
                   <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Baza</p>
                   <p className="text-lg font-black text-emerald-400 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Active</p>
                 </div>
                 <div className="bg-amber-500/5 border border-amber-500/10 p-5 rounded-2xl">
                   <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">API</p>
                   <p className="text-lg font-black text-amber-400 flex items-center gap-2">{stats.totalOrders} sorğu</p>
                 </div>
               </div>
               <div className="mt-8 flex items-center justify-between text-xs text-slate-500 border-t border-white/5 pt-6">
                 <span>Cəmi istifadəçi: <strong className="text-white">{stats.totalUsers}</strong></span>
                 <span>Cəmi sifariş: <strong className="text-white">{stats.totalOrders}</strong></span>
                 <span>Gözləyən: <strong className="text-white">{stats.pendingPartnerRequests + stats.pendingApplications}</strong></span>
               </div>
            </motion.div>
         </div>
      </div>
   );
}
