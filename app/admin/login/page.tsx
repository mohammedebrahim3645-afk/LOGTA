"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { LockKeyhole, ArrowLeft } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email:email.trim(), password });
    setLoading(false);
    if (error) { setError("تعذر تسجيل الدخول. تأكد من البريد وكلمة المرور وأن حساب الإدارة تمت إضافته في Supabase."); return; }
    router.replace("/admin");
  }

  return <main className="admin-shell" dir="rtl">
    <form className="admin-login" onSubmit={submit}>
      <div className="admin-lock"><LockKeyhole size={25}/></div>
      <span className="eyebrow">LOGTA / PRIVATE ADMIN</span>
      <h1>لوحة إدارة لُقطة</h1>
      <p>الدخول مخصص لصاحب الموقع فقط.</p>
      <label>البريد الإلكتروني<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com"/></label>
      <label>كلمة المرور<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="كلمة مرور حساب الإدارة"/></label>
      {error && <div className="admin-error" role="alert">{error}</div>}
      <button type="submit" disabled={loading}>{loading?"جاري الدخول...":"تسجيل الدخول"} <ArrowLeft size={17}/></button>
      <Link href="/" className="admin-back">العودة للموقع</Link>
    </form>
  </main>;
}
