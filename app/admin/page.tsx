"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { RefreshCw, LogOut, PackageSearch, Phone, MapPin, Clock3, Trash2 } from "lucide-react";

type RequestRow = {
  id:string; type:"buy"|"sell"; data:Record<string,string>;
  status:"new"|"contacted"|"done"|"archived"; created_at:string;
};

const statusNames:Record<RequestRow["status"],string> = {
  new:"جديد", contacted:"تم التواصل", done:"مكتمل", archived:"مؤرشف"
};

export default function AdminDashboard() {
  const router = useRouter();
  const [rows,setRows] = useState<RequestRow[]>([]);
  const [filter,setFilter] = useState<"all"|"buy"|"sell">("all");
  const [loading,setLoading] = useState(true);
  const [message,setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setMessage("");
    const { data:auth } = await supabase.auth.getUser();
    if (!auth.user) { router.replace("/admin/login"); return; }
    const { data,error } = await supabase.from("requests").select("*").order("created_at",{ascending:false});
    if (error) setMessage("مش قادرين نحمّل الطلبات. تأكد من إعداد سياسات قاعدة البيانات وأن حسابك مصرح له.");
    else setRows((data || []) as RequestRow[]);
    setLoading(false);
  },[router]);

  useEffect(()=>{ void load(); },[load]);

  async function updateStatus(id:string,status:RequestRow["status"]) {
    const { error } = await supabase.from("requests").update({status}).eq("id",id);
    if (error) { setMessage("تعذر تحديث حالة الطلب. راجع صلاحيات حساب الإدارة."); return; }
    setRows(current=>current.map(row=>row.id===id?{...row,status}:row));
  }

  async function deleteRequest(id:string) {
    if (!window.confirm("متأكد إنك عايز تحذف الطلب نهائيًا؟")) return;
    const { error } = await supabase.from("requests").delete().eq("id",id);
    if (error) { setMessage("تعذر حذف الطلب. تأكد من تشغيل تحديث قاعدة البيانات وصلاحيات الإدارة."); return; }
    setRows(current=>current.filter(row=>row.id!==id));
    setMessage("تم حذف الطلب.");
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  const visible = rows.filter(row=>filter==="all" || row.type===filter);
  return <main className="admin-dashboard" dir="rtl">
    <header className="admin-header">
      <Link href="/" className="admin-brand"><b>لُقطة</b><span>LOGTA / ADMIN</span></Link>
      <div><button onClick={()=>void load()} className="admin-icon-button" aria-label="تحديث"><RefreshCw size={17}/></button><button onClick={logout} className="admin-logout"><LogOut size={16}/> خروج</button></div>
    </header>
    <section className="admin-content">
      <div className="admin-title-row"><div><span className="eyebrow">PRIVATE CONTROL PANEL</span><h1>طلبات لُقطة</h1><p>كل طلبات الشراء وعروض البيع في مكان واحد.</p></div><div className="admin-count"><b>{rows.length}</b><span>إجمالي الطلبات</span></div></div>
      <div className="admin-filters">
        <button className={filter==="all"?"selected":""} onClick={()=>setFilter("all")}>الكل ({rows.length})</button>
        <button className={filter==="buy"?"selected":""} onClick={()=>setFilter("buy")}>طلبات الشراء ({rows.filter(r=>r.type==="buy").length})</button>
        <button className={filter==="sell"?"selected":""} onClick={()=>setFilter("sell")}>عروض البيع ({rows.filter(r=>r.type==="sell").length})</button>
      </div>
      {message && <p className="admin-error">{message}</p>}
      {loading ? <div className="admin-empty">جاري تحميل الطلبات...</div> : visible.length===0 ? <div className="admin-empty"><PackageSearch size={34}/><b>لسه مفيش طلبات</b><span>أي طلب جديد من الموقع هيظهر هنا تلقائيًا.</span></div> :
        <div className="admin-request-list">{visible.map(row=><article className="admin-request" key={row.id}>
          <div className="admin-request-top"><span className={row.type==="buy"?"type-buy":"type-sell"}>{row.type==="buy"?"طلب شراء":"عرض بيع"}</span><time><Clock3 size={13}/>{new Date(row.created_at).toLocaleString("ar-SA")}</time><select aria-label="حالة الطلب" value={row.status} onChange={e=>void updateStatus(row.id,e.target.value as RequestRow["status"])}>{Object.entries(statusNames).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></div>
          <h2>{row.data.name || "بدون اسم"} <small>{row.data.phone || ""}</small></h2>
          <div className="admin-meta"><span><MapPin size={14}/>{[row.data.city,row.data.district].filter(Boolean).join(" - ")}</span>{row.data.phone && <a href={"tel:"+row.data.phone}><Phone size={14}/>{row.data.phone}</a>}</div>
          <div className="admin-details">{Object.entries(row.data).filter(([,value])=>Boolean(value)).map(([key,value])=><div key={key}><b>{keyLabel(key)}</b><span>{value}</span></div>)}</div>
          <div className="admin-card-actions"><div className="admin-id">رقم الطلب: {row.id}</div><button type="button" className="admin-delete" onClick={()=>void deleteRequest(row.id)}><Trash2 size={15}/> حذف الطلب</button></div>
        </article>)}</div>}
    </section>
  </main>;
}

function keyLabel(key:string) {
  const labels:Record<string,string> = {
    name:"الاسم",phone:"الجوال",city:"المدينة",district:"الحي",color:"اللون",
    sofas:"الكمية / التكوين",chairs:"الكراسي",space:"المساحة",budget:"الميزانية",
    style:"الستايل",conditionPreference:"الحالة المطلوبة",delivery:"التوصيل",
    timeframe:"موعد الاحتياج",itemType:"نوع المعروض",condition:"الحالة",
    age:"عمر الكنب",price:"السعر",negotiable:"التفاوض",pickup:"الاستلام",notes:"ملاحظات"
  };
  return labels[key] || key;
}
