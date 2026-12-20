"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowUpLeft, CheckCircle2, Phone, MessageCircle, Sofa, Armchair, MapPin, Menu, X, Sparkles } from "lucide-react";

const PHONE = "0570324724";
const WA = "966570324724";
type Mode = "buy" | "sell";
type FormValues = {
  name: string; phone: string; city: string; district: string; color: string;
  sofas: string; chairs: string; space: string; budget: string; notes: string;
};
const initial: FormValues = { name:"", phone:"", city:"الرياض", district:"", color:"", sofas:"", chairs:"لا", space:"", budget:"", notes:"" };

function Field({label,children}:{label:string;children:ReactNode}) {
  return <label className="order-field"><span>{label}</span>{children}</label>;
}

export default function Home() {
  const [mode,setMode] = useState<Mode>("buy");
  const [values,setValues] = useState<FormValues>(initial);
  const [sent,setSent] = useState(false);
  const [menu,setMenu] = useState(false);
  const update = (key:keyof FormValues,value:string) => setValues(v=>({...v,[key]:value}));
  const message = [
    mode === "buy" ? "طلب شراء كنب من لُقطة" : "عرض بيع كنب إلى لُقطة",
    "الاسم: "+values.name, "رقم الجوال: "+values.phone, "المدينة: "+values.city,
    "الحي / الموقع: "+values.district, "اللون: "+values.color,
    "عدد الكنب: "+values.sofas, "عدد الكراسي: "+values.chairs,
    ...(mode === "buy" ? ["مساحة المكان: "+values.space,"الميزانية التقريبية: "+(values.budget || "غير محددة")] : ["السعر المطلوب: "+values.budget+" ريال"]),
    "ملاحظات: "+(values.notes || "لا يوجد")
  ].join("\n");
  const whatsapp = "https://wa.me/"+WA+"?text="+encodeURIComponent(message);
  const submit = (e:FormEvent<HTMLFormElement>) => { e.preventDefault(); setSent(true); };
  const changeMode = (next:Mode) => { setMode(next); setSent(false); setValues(initial); };

  return <main className="new-site">
    <div className="topline"><span>سوق الكنب والأثاث في السعودية</span><span>لُقطة حلوة تبدأ من هنا ✳</span></div>
    <header className="masthead wrap">
      <a href="#" className="wordmark"><span className="logo-symbol">ل</span><span>لُقطة<small>LOGTA / SAUDI SOFA MARKET</small></span></a>
      <nav className={menu?"main-nav nav-open":"main-nav"}><a href="#request" onClick={()=>setMenu(false)}>ابدأ طلبك</a><a href="#how" onClick={()=>setMenu(false)}>كيف تعمل لُقطة؟</a></nav>
      <div className="head-tools"><a className="sell-link" href="#request">اطلب كنبك <ArrowUpLeft size={17}/></a><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="القائمة">{menu?<X/>:<Menu/>}</button></div>
    </header>

    <section className="editorial-hero request-hero">
      <div className="hero-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90" alt="غرفة معيشة أنيقة وكنب مريح"/><div className="photo-caption"><span>YOUR SOFA. YOUR STYLE.</span><b>اختار اللي يناسب بيتك.</b></div></div>
      <div className="hero-panel"><div className="overline"><i/> A BETTER WAY TO FIND YOUR SOFA</div><h1>كنب على<br/> <em>مقاسك.</em></h1><p>مش محتاج تلف وتدور. قولنا محتاج إيه وإحنا نتواصل معاك ونساعدك تلاقي الاختيار المناسب.</p><div className="hero-cta"><a href="#request">ابدأ دلوقتي <ArrowLeft size={18}/></a><span>BUY OR SELL / LOGTA</span></div><div className="hero-foot"><div><b>طلب سهل</b><small>املى البيانات في دقيقة</small></div><div><b>تواصل مباشر</b><small>على الواتساب أو الهاتف</small></div></div></div>
    </section>

    <section className="order-section" id="request"><div className="wrap order-wrap">
      <div className="section-top"><div><span className="eyebrow">TELL US WHAT YOU NEED</span><h2>خلّينا نوصلك <em>باللُقطة.</em></h2></div><p>سواء بتدور على كنب أو عندك كنب للبيع، ابدأ من هنا.</p></div>
      <div className="order-card">
        <div className="order-tabs" role="tablist" aria-label="نوع الطلب">
          <button type="button" className={mode==="buy"?"order-tab active":"order-tab"} onClick={()=>changeMode("buy")}><Sofa size={19}/><span><b>عايز أشتري كنب</b><small>اطلب المواصفات اللي تناسبك</small></span></button>
          <button type="button" className={mode==="sell"?"order-tab active":"order-tab"} onClick={()=>changeMode("sell")}><Armchair size={19}/><span><b>عايز أبيع كنب</b><small>اعرض الكنب اللي عندك</small></span></button>
        </div>
        {sent ? <div className="success-panel"><span className="success-icon"><CheckCircle2 size={34}/></span><span className="eyebrow">YOUR REQUEST IS READY</span><h3>تمام، بياناتك جاهزة!</h3><p>اضغط على واتساب لإرسال تفاصيل طلبك مباشرة، أو اتصل بينا على الرقم ده وهنكمل معاك.</p><a className="phone-number" href={"tel:"+PHONE} dir="ltr">{PHONE}</a><div className="success-actions"><a className="whatsapp-button" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18}/> ابعت التفاصيل على واتساب</a><a className="call-button" href={"tel:"+PHONE}><Phone size={17}/> اتصل الآن</a></div><button className="edit-request" onClick={()=>setSent(false)}>رجوع لمراجعة البيانات</button></div> :
        <form className="order-form" onSubmit={submit}>
          <div className="form-heading"><span className="form-step">01 / YOUR DETAILS</span><h3>{mode==="buy"?"مواصفات الكنب اللي بتدور عليه":"تفاصيل الكنب اللي عايز تبيعه"}</h3><p>{mode==="buy"?"املأ طلبك بالمواصفات والمساحة، وهنرجعلك بالمتاح.":"قولنا تفاصيل القطع والسعر والمكان عشان نقدر نراجع عرضك."}</p></div>
          <div className="fields-grid">
            <Field label="الاسم"><input required value={values.name} onChange={e=>update("name",e.target.value)} placeholder="اسمك بالكامل"/></Field>
            <Field label="رقم الجوال"><input required type="tel" inputMode="tel" value={values.phone} onChange={e=>update("phone",e.target.value)} placeholder="05xxxxxxxx" pattern="[0-9+\\s-]{8,16}"/></Field>
            <Field label="المدينة"><select value={values.city} onChange={e=>update("city",e.target.value)}><option>الرياض</option><option>جدة</option><option>مكة المكرمة</option><option>المدينة المنورة</option><option>الدمام</option><option>الخبر</option><option>الطائف</option><option>تبوك</option><option>أبها</option><option>مدينة أخرى</option></select></Field>
            <Field label="الحي أو اللوكيشن"><input required value={values.district} onChange={e=>update("district",e.target.value)} placeholder="مثال: حي النرجس، الرياض"/></Field>
            <Field label="اللون"><select required value={values.color} onChange={e=>update("color",e.target.value)}><option value="">اختار اللون</option><option>أوف وايت / بيج</option><option>رمادي</option><option>بني</option><option>أسود</option><option>أزرق</option><option>أخضر</option><option>ألوان فاتحة</option><option>ألوان غامقة</option><option>أي لون مناسب</option><option>لون آخر (في الملاحظات)</option></select></Field>
            <Field label="عدد قطع الكنب"><select required value={values.sofas} onChange={e=>update("sofas",e.target.value)}><option value="">اختار العدد</option><option>قطعة واحدة</option><option>2 قطع</option><option>3 قطع</option><option>4 قطع</option><option>5 قطع أو أكثر</option><option>ركنة</option><option>طقم كامل</option></select></Field>
            <Field label="هل تحتاج كراسي؟"><select value={values.chairs} onChange={e=>update("chairs",e.target.value)}><option>لا</option><option>نعم، كرسي واحد</option><option>نعم، كرسيين</option><option>نعم، 3 كراسي أو أكثر</option><option>حسب المتاح</option></select></Field>
            {mode==="buy" ? <Field label="مساحة المكان"><select required value={values.space} onChange={e=>update("space",e.target.value)}><option value="">اختار المساحة</option><option>صغيرة (أقل من 3 × 3 م)</option><option>متوسطة (3 × 4 م تقريبًا)</option><option>كبيرة (4 × 5 م أو أكثر)</option><option>مجلس / صالة كبيرة</option><option>مش متأكد من المساحة</option></select></Field> : <Field label="السعر المطلوب (ريال سعودي)"><input required type="number" min="0" value={values.budget} onChange={e=>update("budget",e.target.value)} placeholder="مثال: 1500"/></Field>}
            {mode==="buy" && <Field label="ميزانيتك التقريبية (ريال)"><select value={values.budget} onChange={e=>update("budget",e.target.value)}><option value="">اختياري - مش محددة</option><option>أقل من 500</option><option>500 - 1000</option><option>1000 - 2000</option><option>2000 - 3500</option><option>3500 - 5000</option><option>أكثر من 5000</option></select></Field>}
            <Field label="تفاصيل إضافية (اختياري)"><textarea value={values.notes} onChange={e=>update("notes",e.target.value)} placeholder={mode==="buy"?"مثلاً: شكل حرف L، قماش سهل التنظيف...":"مثلاً: حالة الكنب، عمره، هل يحتاج نقل..."} rows={3}/></Field>
          </div>
          <div className="form-bottom"><span><MapPin size={16}/> {mode==="buy"?"هنراعي المدينة والمساحة في ترشيح المناسب.":"هنراجع السعر والموقع وتفاصيل المعروض."}</span><button className="submit-order" type="submit">تأكيد البيانات <ArrowLeft size={18}/></button></div>
          <p className="privacy-note">بالضغط على تأكيد، هتظهرلك بيانات التواصل. مش بننشر رقمك أو بياناتك على الموقع.</p>
        </form>}
      </div>
    </div></section>

    <section className="how-section wrap" id="how"><div className="section-top"><div><span className="eyebrow">SIMPLE AS IT SHOULD BE</span><h2>ثلاث خطوات و<em>خلاص.</em></h2></div></div><div className="how-grid"><article><span>01</span><Sparkles/><h3>املأ الفورم</h3><p>اختار شراء أو بيع واكتب التفاصيل الأساسية.</p></article><article><span>02</span><MessageCircle/><h3>تواصل معانا</h3><p>ابعت طلبك على واتساب أو اتصل بينا مباشرة.</p></article><article><span>03</span><CheckCircle2/><h3>نكمل سوا</h3><p>نتكلم في التفاصيل ونتفق على الخطوة المناسبة.</p></article></div></section>

    <footer className="footer-new"><div className="wrap footer-row"><a href="#" className="wordmark"><span className="logo-symbol">ل</span><span>لُقطة<small>LOGTA / SAUDI SOFA MARKET</small></span></a><a href={"https://wa.me/"+WA} target="_blank" rel="noreferrer" className="footer-contact"><MessageCircle size={16}/> تواصل مع لُقطة</a><small>© 2026 LOGTA — لُقطة تليق ببيتك.</small></div></footer>
  </main>;
}
