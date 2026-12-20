"use client";

import { useState, useEffect, type FormEvent, type ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, ArrowUpLeft, CheckCircle2, Phone, MessageCircle, Sofa, Armchair, MapPin, Menu, X, Sparkles } from "lucide-react";

const PHONE = "0570324724";
const WA = "966570324724";
type Mode = "buy" | "sell";
type FormValues = {
  name: string; phone: string; city: string; district: string;
  color: string; sofas: string; chairs: string; space: string;
  budget: string; style: string; conditionPreference: string;
  delivery: string; timeframe: string;
  itemType: string; condition: string; age: string; price: string;
  negotiable: string; pickup: string; notes: string;
};
const initial: FormValues = {
  name:"", phone:"", city:"الرياض", district:"", color:"", sofas:"", chairs:"لا",
  space:"", budget:"", style:"", conditionPreference:"مستعمل بحالة ممتازة أو جديد",
  delivery:"أحتاج توصيل", timeframe:"خلال أسبوع",
  itemType:"طقم كنب", condition:"ممتازة", age:"", price:"",
  negotiable:"قابل للتفاوض", pickup:"متاح للاستلام من الموقع", notes:""
};

function Field({label,children}:{label:string;children:ReactNode}) {
  return <label className="order-field"><span>{label}</span>{children}</label>;
}

export default function Home() {
  const [mode,setMode] = useState<Mode>("buy");
  const [values,setValues] = useState<FormValues>(initial);
  const [sent,setSent] = useState(false);
  const [modalOpen,setModalOpen] = useState(false);
  const [submitting,setSubmitting] = useState(false);
  const [submitError,setSubmitError] = useState("");
  const [menu,setMenu] = useState(false);
  const [requestId,setRequestId] = useState<string | null>(null);
  const [editToken,setEditToken] = useState<string | null>(null);
  const [expiresAt,setExpiresAt] = useState<number | null>(null);
  const [secondsLeft,setSecondsLeft] = useState(600);
  useEffect(()=>{ if(!expiresAt) return; const tick=()=>setSecondsLeft(Math.max(0,Math.ceil((expiresAt-Date.now())/1000))); tick(); const timer=window.setInterval(tick,1000); return ()=>window.clearInterval(timer); },[expiresAt]);
  const update = (key:keyof FormValues,value:string) => setValues(v=>({...v,[key]:value}));
  const details = mode === "buy"
    ? ["طلب شراء كنب من لُقطة","الاسم: "+values.name,"رقم الجوال: "+values.phone,"المدينة: "+values.city,"الحي: "+values.district,"الستايل: "+values.style,"اللون: "+values.color,"الكمية / التكوين: "+values.sofas,"الكراسي الإضافية: "+values.chairs,"مساحة المكان: "+values.space,"الحالة المطلوبة: "+values.conditionPreference,"الميزانية: "+(values.budget || "مرنة / غير محددة"),"التوصيل: "+values.delivery,"موعد الاحتياج: "+values.timeframe,"ملاحظات: "+(values.notes || "لا يوجد")]
    : ["عرض بيع كنب إلى لُقطة","الاسم: "+values.name,"رقم الجوال: "+values.phone,"المدينة: "+values.city,"الحي / موقع المعاينة: "+values.district,"نوع المعروض: "+values.itemType,"عدد قطع الكنب: "+values.sofas,"عدد الكراسي: "+values.chairs,"اللون: "+values.color,"حالة الكنب: "+values.condition,"عمر الكنب: "+values.age,"السعر المطلوب: "+values.price+" ريال","السعر: "+values.negotiable,"الاستلام: "+values.pickup,"تفاصيل الحالة والعيوب: "+(values.notes || "لا يوجد")];
  const whatsapp = "https://wa.me/"+WA+"?text="+encodeURIComponent(details.join("\n"));
  const submit = async (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      if (requestId && editToken) {
        if (!expiresAt || Date.now() >= expiresAt) throw new Error("Edit window expired");
        const { data, error } = await supabase.rpc("update_request_with_token", {
          p_id: requestId, p_token: editToken, p_data: values
        });
        if (error) throw error;
        if (data !== true) throw new Error("Edit window expired or invalid token");
      } else {
        const id = crypto.randomUUID();
        const token = crypto.randomUUID() + crypto.randomUUID();
        const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
        const tokenHash = Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,"0")).join("");
        const deadline = Date.now() + 10 * 60 * 1000;
        const { error } = await supabase.from("requests").insert({
          id, type: mode, data: values, edit_token_hash: tokenHash,
          editable_until: new Date(deadline).toISOString()
        });
        if (error) throw error;
        setRequestId(id); setEditToken(token); setExpiresAt(deadline); setSecondsLeft(600);
      }
      setSent(true);
    } catch (error) {
      console.error("LOGTA request submission failed", error);
      setSubmitError(requestId ? "انتهت مهلة التعديل أو تعذر تحديث الطلب. لن ننشئ طلبًا جديدًا بدلًا منه." : "حصلت مشكلة أثناء حفظ الطلب. راجع اتصالك وحاول مرة تانية، أو تواصل معنا على واتساب.");
    } finally {
      setSubmitting(false);
    }
  };
  const changeMode = (next:Mode) => { setMode(next); setSent(false); setSubmitError(""); setValues(initial); setRequestId(null); setEditToken(null); setExpiresAt(null); setSecondsLeft(600); };

  return <main className="new-site">
    <div className="topline"><span>سوق الكنب والأثاث في السعودية</span><span>لُقطة حلوة تبدأ من هنا ✳</span></div>
    <header className="masthead wrap">
      <a href="#" className="wordmark"><span className="logo-symbol">ل</span><span>لُقطة<small>LOGTA / SAUDI SOFA MARKET</small></span></a>
      <nav className={menu?"main-nav nav-open":"main-nav"}><a href="#request" onClick={()=>setMenu(false)}>ابدأ طلبك</a><a href="#how" onClick={()=>setMenu(false)}>كيف تعمل لُقطة؟</a></nav>
      <div className="head-tools"><a className="sell-link" href="#request">اطلب كنبك <ArrowUpLeft size={17}/></a><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="القائمة">{menu?<X/>:<Menu/>}</button></div>
    </header>

    <section className="editorial-hero request-hero">
      <div className="hero-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90" alt="غرفة معيشة أنيقة وكنب مريح"/><div className="photo-caption"><span>YOUR SOFA. YOUR STYLE.</span><b>اختار اللي يناسب بيتك.</b></div></div>
      <div className="hero-panel"><div className="overline"><i/> A BETTER WAY TO FIND YOUR SOFA</div><h1>كنب على<br/> <em>مقاسك.</em></h1><p>بتدور على كنب يناسب بيتك؟ أو عندك طقم وعايز تبيعه؟ لكل واحد طريقته وطلباته الخاصة في لُقطة.</p><div className="hero-cta"><a href="#request">ابدأ دلوقتي <ArrowLeft size={18}/></a><span>BUY OR SELL / LOGTA</span></div><div className="hero-foot"><div><b>للمشتري</b><small>حدد احتياجك ومواصفاتك</small></div><div><b>للبائع</b><small>اعرض تفاصيل القطعة وسعرها</small></div></div></div>
    </section>

    <section className="order-section" id="request"><div className="wrap order-wrap">
      <div className="section-top"><div><span className="eyebrow">TELL US WHAT YOU NEED</span><h2>خلّينا نوصلك <em>باللُقطة.</em></h2></div><p>اختار نوع العملية، وهتلاقي نموذج معمول مخصوص ليها.</p></div>
      <div className="request-choices">
        <button type="button" className="request-choice" onClick={()=>{changeMode("buy");setModalOpen(true);}}>
          <span className="choice-icon"><Sofa size={24}/></span><span><b>عايز أشتري كنب</b><small>قولنا بتدور على إيه وإحنا نساعدك تلاقيه.</small></span><ArrowLeft/>
        </button>
        <button type="button" className="request-choice" onClick={()=>{changeMode("sell");setModalOpen(true);}}>
          <span className="choice-icon"><Armchair size={24}/></span><span><b>عايز أبيع كنب</b><small>سجّل بيانات الكنب والسعر المطلوب.</small></span><ArrowLeft/>
        </button>
      </div>
      {modalOpen && <div className="modal-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)setModalOpen(false);}}>
      <div className="order-card modal-card" onMouseDown={e=>e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={()=>setModalOpen(false)} aria-label="إغلاق"><X size={20}/></button>
        <div className="order-tabs" role="tablist" aria-label="نوع الطلب">
          <button type="button" className={mode==="buy"?"order-tab active":"order-tab"} onClick={()=>changeMode("buy")}><Sofa size={19}/><span><b>عايز أشتري كنب</b><small>حدد احتياجك عشان ندوّرلك</small></span></button>
          <button type="button" className={mode==="sell"?"order-tab active":"order-tab"} onClick={()=>changeMode("sell")}><Armchair size={19}/><span><b>عايز أبيع كنب</b><small>سجّل بيانات المعروض للبيع</small></span></button>
        </div>
        {sent ? <div className="success-panel"><span className="success-icon"><CheckCircle2 size={34}/></span><span className="eyebrow">YOUR REQUEST IS READY</span><h3>{mode==="buy"?"طلب الشراء جاهز!":"عرض البيع جاهز!"}</h3><p>تم تسجيل طلبك بنجاح. تقدر تعدّل نفس الطلب خلال العشر دقائق القادمة، وأي تعديل هيحدّث الطلب الموجود بدل إنشاء طلب جديد.</p><div className="edit-countdown" aria-live="polite"><span>الوقت المتبقي للتعديل</span><b>{Math.floor(secondsLeft/60).toString().padStart(2,"0")}:{(secondsLeft%60).toString().padStart(2,"0")}</b></div><a className="phone-number" href={"tel:"+PHONE} dir="ltr">{PHONE}</a><div className="success-actions"><a className="whatsapp-button" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18}/> {mode==="buy"?"ابعت طلب الشراء على واتساب":"ابعت عرض البيع على واتساب"}</a><a className="call-button" href={"tel:"+PHONE}><Phone size={17}/> اتصل الآن</a></div><button className="edit-request" disabled={secondsLeft===0} onClick={()=>setSent(false)}>{secondsLeft>0?"تعديل نفس الطلب":"انتهت مهلة التعديل"}</button></div> :
        <form className="order-form" onSubmit={submit}>
          <div className="form-heading"><span className="form-step">{mode==="buy"?"01 / BUYER REQUEST":"01 / SELLER LISTING"}</span><h3>{mode==="buy"?"خلّينا نعرف الكنب اللي محتاجه":"عرّفنا على الكنب اللي هتعرضه"}</h3><p>{mode==="buy"?"جاوب على الأسئلة دي عشان نقدر نفهم ذوقك واحتياج بيتك وميزانيتك.":"معلومات واضحة عن حالة الكنب وسعره ومكانه تساعدنا نراجع عرضك بسرعة."}</p></div>
          <div className="fields-grid">
            {mode==="buy" ? <>
              <Field label="الستايل المفضل"><select required value={values.style} onChange={e=>update("style",e.target.value)}><option value="">اختار الستايل</option><option>مودرن</option><option>كلاسيك</option><option>نيو كلاسيك</option><option>بسيط / مينيمال</option><option>مش فارقة، المهم الجودة</option></select></Field>
              <Field label="اللون المفضل"><select required value={values.color} onChange={e=>update("color",e.target.value)}><option value="">اختار اللون</option><option>أوف وايت / بيج</option><option>رمادي</option><option>بني</option><option>أسود</option><option>أزرق</option><option>أخضر</option><option>ألوان فاتحة</option><option>أي لون مناسب</option></select></Field>
              <Field label="تكوين الكنب المطلوب"><select required value={values.sofas} onChange={e=>update("sofas",e.target.value)}><option value="">اختار التكوين</option><option>كنبة 3 مقاعد</option><option>كنبة 2 مقعد</option><option>كنبة + 2 فوتيه</option><option>ركنة حرف L</option><option>طقم كامل</option><option>مجموعة كنب للمجلس</option><option>لسه بحدد</option></select></Field>
              <Field label="هل تحتاج كراسي إضافية؟"><select value={values.chairs} onChange={e=>update("chairs",e.target.value)}><option>لا</option><option>كرسي واحد</option><option>كرسيين</option><option>3 كراسي أو أكثر</option><option>حسب الطقم المتاح</option></select></Field>
              <Field label="مساحة المكان"><select required value={values.space} onChange={e=>update("space",e.target.value)}><option value="">اختار المساحة</option><option>صغيرة (أقل من 3 × 3 م)</option><option>متوسطة (3 × 4 م تقريبًا)</option><option>كبيرة (4 × 5 م أو أكثر)</option><option>مجلس / صالة كبيرة</option><option>مش متأكد</option></select></Field>
              <Field label="الحالة اللي تقبلها"><select value={values.conditionPreference} onChange={e=>update("conditionPreference",e.target.value)}><option>مستعمل بحالة ممتازة أو جديد</option><option>جديد فقط</option><option>مستعمل نظيف جدًا</option><option>أي حالة بسعر مناسب</option></select></Field>
              <Field label="ميزانيتك (ريال سعودي)"><select value={values.budget} onChange={e=>update("budget",e.target.value)}><option value="">اختياري - مرنة</option><option>أقل من 500</option><option>500 - 1000</option><option>1000 - 2000</option><option>2000 - 3500</option><option>3500 - 5000</option><option>أكثر من 5000</option></select></Field>
              <Field label="متى تحتاج الكنب؟"><select value={values.timeframe} onChange={e=>update("timeframe",e.target.value)}><option>في أقرب وقت</option><option>خلال أسبوع</option><option>خلال شهر</option><option>لسه باستكشف الخيارات</option></select></Field>
              <Field label="هل تحتاج توصيل؟"><select value={values.delivery} onChange={e=>update("delivery",e.target.value)}><option>أحتاج توصيل</option><option>أقدر أستلمه بنفسي</option><option>حسب المكان والتكلفة</option></select></Field>
            </> : <>
              <Field label="نوع المعروض"><select required value={values.itemType} onChange={e=>update("itemType",e.target.value)}><option>طقم كنب</option><option>ركنة</option><option>كنبة منفردة</option><option>فوتيه / كرسي</option><option>مجلس كامل</option><option>كنب مع طاولات أو ملحقات</option></select></Field>
              <Field label="عدد قطع الكنب"><select required value={values.sofas} onChange={e=>update("sofas",e.target.value)}><option value="">اختار العدد</option><option>قطعة واحدة</option><option>2 قطع</option><option>3 قطع</option><option>4 قطع</option><option>5 قطع أو أكثر</option><option>ركنة</option></select></Field>
              <Field label="عدد الكراسي / الفوتيه"><select value={values.chairs} onChange={e=>update("chairs",e.target.value)}><option>لا يوجد</option><option>كرسي واحد</option><option>كرسيين</option><option>3 كراسي أو أكثر</option></select></Field>
              <Field label="لون الكنب"><input required value={values.color} onChange={e=>update("color",e.target.value)} placeholder="مثال: رمادي فاتح"/></Field>
              <Field label="حالة الكنب الحالية"><select required value={values.condition} onChange={e=>update("condition",e.target.value)}><option>ممتازة</option><option>جيدة جدًا</option><option>جيدة مع آثار استخدام</option><option>يحتاج إصلاح</option></select></Field>
              <Field label="عمر الكنب التقريبي"><select value={values.age} onChange={e=>update("age",e.target.value)}><option value="">اختار العمر</option><option>أقل من 6 شهور</option><option>من 6 شهور لسنة</option><option>من سنة إلى 3 سنوات</option><option>أكثر من 3 سنوات</option><option>مش متأكد</option></select></Field>
              <Field label="السعر المطلوب (ريال سعودي)"><input required type="number" min="1" value={values.price} onChange={e=>update("price",e.target.value)} placeholder="مثال: 1500"/></Field>
              <Field label="هل السعر قابل للتفاوض؟"><select value={values.negotiable} onChange={e=>update("negotiable",e.target.value)}><option>قابل للتفاوض</option><option>نهائي</option></select></Field>
              <Field label="طريقة الاستلام"><select value={values.pickup} onChange={e=>update("pickup",e.target.value)}><option>متاح للاستلام من الموقع</option><option>أقدر أوفر توصيل بالاتفاق</option><option>محتاج المشتري يرتب النقل</option></select></Field>
              <Field label="تفاصيل الحالة أو أي عيوب (مهم للمشتري)"><textarea required value={values.notes} onChange={e=>update("notes",e.target.value)} placeholder="اكتب حالة القماش والإسفنج، وأي خدوش أو عيوب، وهل فيه صور تقدر تبعتها على واتساب..." rows={3}/></Field>
            </>}
            <div className="form-divider"><span>بيانات التواصل والموقع</span></div>
            <Field label="الاسم"><input required value={values.name} onChange={e=>update("name",e.target.value)} placeholder="اسمك بالكامل"/></Field>
            <Field label="رقم الجوال"><input required type="tel" inputMode="tel" value={values.phone} onChange={e=>update("phone",e.target.value)} placeholder="05xxxxxxxx" pattern="[0-9+\\s-]{8,16}"/></Field>
            <Field label="المدينة"><select value={values.city} onChange={e=>update("city",e.target.value)}><option>الرياض</option><option>جدة</option><option>مكة المكرمة</option><option>المدينة المنورة</option><option>الدمام</option><option>الخبر</option><option>الطائف</option><option>تبوك</option><option>أبها</option><option>مدينة أخرى</option></select></Field>
            <Field label={mode==="buy"?"الحي اللي تبي التوصيل له":"الحي / موقع الكنب للمعاينة"}><input required value={values.district} onChange={e=>update("district",e.target.value)} placeholder="مثال: حي النرجس، الرياض"/></Field>
            {mode==="buy" && <Field label="تفاصيل إضافية (اختياري)"><textarea value={values.notes} onChange={e=>update("notes",e.target.value)} placeholder="مثلاً: مقاس محدد، نوع قماش، وجود أطفال..." rows={3}/></Field>}
          </div>
          {submitError && <p className="submit-error" role="alert">{submitError}</p>}
          <div className="form-bottom"><span><MapPin size={16}/> {mode==="buy"?"هنستخدم تفضيلاتك عشان نبحث عن الأنسب.":"هنراجع تفاصيل المعروض والسعر وموقعه."}</span><button className="submit-order" type="submit" disabled={submitting}>{submitting?"جاري حفظ الطلب...":mode==="buy"?"تأكيد طلب الشراء":"تأكيد عرض البيع"} <ArrowLeft size={18}/></button></div>
          <p className="privacy-note">بياناتك بتتحفظ بشكل آمن لمراجعة طلبك، ومش بتظهر للزوار.</p>
        </form>}
      </div></div>}
    </div></section>

    <section className="why-logta-section">
      <div className="wrap">
        <div className="section-top"><div><span className="eyebrow">THE LOGTA DIFFERENCE</span><h2>مش بس كنب… <em>راحة بال.</em></h2></div><p>تجربة أسهل من أول بحث لحد ما القطعة توصل بيتك.</p></div>
        <div className="benefit-grid">
          <article className="benefit-card benefit-featured"><span className="benefit-number">01</span><div className="benefit-icon"><Sparkles size={23}/></div><h3>اختيارات على ذوقك</h3><p>بدل ما تلف كتير، ابعت مواصفاتك وميزانيتك وفريق لُقطة يساعدك توصل للأنسب.</p><small>MADE AROUND YOUR NEEDS</small></article>
          <article className="benefit-card"><span className="benefit-number">02</span><div className="benefit-icon"><CheckCircle2 size={23}/></div><h3>تفاصيل أوضح</h3><p>نهتم بمعرفة حالة القطعة وملاحظاتها قبل ما تكمل قرارك.</p></article>
          <article className="benefit-card"><span className="benefit-number">03</span><div className="benefit-icon"><MapPin size={23}/></div><h3>حسب مدينتك</h3><p>حدد مدينتك وحيّك عشان نراعي الموقع والتوصيل من البداية.</p></article>
          <article className="benefit-card"><span className="benefit-number">04</span><div className="benefit-icon"><MessageCircle size={23}/></div><h3>تواصل مباشر</h3><p>تفاصيل طلبك توصلنا، وتقدر تكمل معانا بسهولة عبر واتساب أو الاتصال.</p></article>
        </div>
      </div>
    </section>

    <section className="style-section wrap">
      <div className="section-top"><div><span className="eyebrow">FIND YOUR FEEL</span><h2>إيه ستايل <em>بيتك؟</em></h2></div><p>اختار الإحساس اللي بتحبه وابدأ طلبك.</p></div>
      <div className="style-grid">
        <button className="style-tile style-modern" onClick={()=>{changeMode("buy");update("style","مودرن");setModalOpen(true);}}><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" alt="غرفة معيشة مودرن"/><span><small>01 / CLEAN LINES</small><b>مودرن وهادي</b><i>ابدأ طلبك <ArrowLeft size={15}/></i></span></button>
        <button className="style-tile style-warm" onClick={()=>{changeMode("buy");update("style","بسيط / مينيمال");setModalOpen(true);}}><img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=85" alt="كنب بألوان دافئة"/><span><small>02 / WARM & COZY</small><b>دافي ومريح</b><i>ابدأ طلبك <ArrowLeft size={15}/></i></span></button>
        <button className="style-tile style-classic" onClick={()=>{changeMode("buy");update("style","كلاسيك");setModalOpen(true);}}><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85" alt="أثاث كلاسيكي أنيق"/><span><small>03 / TIMELESS</small><b>كلاسيك أنيق</b><i>ابدأ طلبك <ArrowLeft size={15}/></i></span></button>
      </div>
    </section>

    <section className="promise-band">
      <div className="wrap promise-inner"><div><span className="eyebrow">A SMARTER SECOND LIFE</span><h2>قطعة حلوة…<br/><em>وفرصة أحلى.</em></h2><p>خلّي الأثاث اللي لسه فيه عمر يلاقي بيت جديد، وخلي بيتك ياخد اللي يستاهله بسعر يناسبك.</p><div className="promise-actions"><button onClick={()=>{changeMode("buy");setModalOpen(true);}}>بدور على كنب <ArrowLeft size={16}/></button><button onClick={()=>{changeMode("sell");setModalOpen(true);}}>عندي كنب أبيعه <ArrowLeft size={16}/></button></div></div><div className="promise-stamp"><span>LOGTA</span><b>اختيار أذكى<br/>لبيتك.</b><small>BUY BETTER. LIVE BETTER.</small></div></div>
    </section>

    <section className="how-section wrap" id="how"><div className="section-top"><div><span className="eyebrow">SIMPLE AS IT SHOULD BE</span><h2>ثلاث خطوات و<em>خلاص.</em></h2></div></div><div className="how-grid"><article><span>01</span><Sparkles/><h3>اختار مسارك</h3><p>نموذج الشراء مختلف عن عرض البيع، وكل واحد له تفاصيله.</p></article><article><span>02</span><MessageCircle/><h3>ابعت التفاصيل</h3><p>راجع بياناتك وابعتها لفريق لُقطة على واتساب.</p></article><article><span>03</span><CheckCircle2/><h3>نكمل سوا</h3><p>نتواصل معاك ونرتب الخطوة المناسبة لطلبك أو عرضك.</p></article></div></section>

    <a className="floating-whatsapp" href={"https://wa.me/"+WA} target="_blank" rel="noreferrer" aria-label="تواصل مع لُقطة على واتساب"><MessageCircle size={21}/><span>اسألنا على واتساب</span></a>
    <footer className="footer-new"><div className="wrap footer-row"><a href="#" className="wordmark"><span className="logo-symbol">ل</span><span>لُقطة<small>LOGTA / SAUDI SOFA MARKET</small></span></a><a href={"https://wa.me/"+WA} target="_blank" rel="noreferrer" className="footer-contact"><MessageCircle size={16}/> تواصل مع لُقطة</a><small>© 2026 LOGTA — لُقطة تليق ببيتك.</small></div></footer>
  </main>;
}
