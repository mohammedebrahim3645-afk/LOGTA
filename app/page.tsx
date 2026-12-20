"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Armchair, BadgeCheck, ChevronDown, Heart, MapPin, Menu, Search, ShieldCheck, SlidersHorizontal, Sofa, Sparkles, Truck, X } from "lucide-react";

type Listing = { id: number; title: string; category: string; city: string; price: number; condition: string; image: string; featured?: boolean; badge?: string };
const listings: Listing[] = [
  { id: 1, title: "ركنة مودرن بلون أوف وايت", category: "ركنات", city: "الرياض", price: 1850, condition: "ممتاز", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85", featured: true, badge: "اختيارنا" },
  { id: 2, title: "كنبة 3 مقاعد بتصميم هادئ", category: "كنب مودرن", city: "جدة", price: 1250, condition: "ممتاز", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=85", badge: "سعر مميز" },
  { id: 3, title: "طقم كنب كلاسيك أنيق", category: "كنب كلاسيك", city: "الدمام", price: 2400, condition: "جيد جدًا", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85" },
  { id: 4, title: "كنبة زاوية رمادي فخم", category: "ركنات", city: "الرياض", price: 2100, condition: "ممتاز", image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=900&q=85", featured: true },
  { id: 5, title: "كنبة مخمل أخضر زيتي", category: "كنب مودرن", city: "مكة", price: 980, condition: "جيد جدًا", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85", badge: "لقطة اليوم" },
  { id: 6, title: "طقم استقبال كلاسيك", category: "كنب كلاسيك", city: "الخبر", price: 3200, condition: "ممتاز", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85" },
];
const categories = [
  { name: "ركنات", en: "CORNER SOFAS", desc: "مساحة تجمع الكل", icon: Sofa, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80" },
  { name: "كنب مودرن", en: "MODERN SOFAS", desc: "بساطة تليق ببيتك", icon: Armchair, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=700&q=80" },
  { name: "كنب كلاسيك", en: "CLASSIC SOFAS", desc: "فخامة تعيش سنين", icon: Sparkles, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80" },
];
const money = (n: number) => new Intl.NumberFormat("ar-SA").format(n);

export default function Home() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("كل المدن");
  const [category, setCategory] = useState("الكل");
  const [sort, setSort] = useState("الأحدث");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const filtered = useMemo(() => listings.filter((item) =>
    (category === "الكل" || item.category === category) && (city === "كل المدن" || item.city === city) &&
    (!onlyFavorites || favorites.includes(item.id)) && (item.title + item.city + item.category).toLowerCase().includes(query.toLowerCase())
  ).sort((a,b) => sort === "السعر الأقل" ? a.price-b.price : sort === "السعر الأعلى" ? b.price-a.price : 0), [query, city, category, sort, favorites, onlyFavorites]);
  const toggleFavorite = (id: number) => setFavorites((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);

  return <main>
    <div className="announcement"><span>✦</span> لُقطة حلوة لبيتك… وأسعار تفرّحك <span>✦</span></div>
    <header className="site-header container">
      <a href="#" className="brand" aria-label="لُقطة الرئيسية"><span className="brand-mark">لُ</span><span className="brand-name">لُقطة<small>LOGTA MARKET</small></span></a>
      <nav className={mobileMenu ? "nav-links open" : "nav-links"}><a href="#discover" onClick={() => setMobileMenu(false)}>اكتشف اللُقطات</a><a href="#categories" onClick={() => setMobileMenu(false)}>الأقسام</a><a href="#how" onClick={() => setMobileMenu(false)}>كيف تعمل لُقطة؟</a></nav>
      <div className="header-actions"><button className="favorite-nav" onClick={() => {setOnlyFavorites(!onlyFavorites); document.getElementById("discover")?.scrollIntoView({behavior:"smooth"});}}><Heart size={17} fill={onlyFavorites ? "currentColor" : "none"}/> <span>المفضلة</span>{favorites.length > 0 && <b>{favorites.length}</b>}</button><a className="button button-dark header-sell" href="#sell">اعرض أثاثك <ArrowUpLeft size={16}/></a><button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="القائمة">{mobileMenu ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero container"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> سوق الأثاث المستعمل… بشكل مختلف</div><h1>بيتك يستاهل<br/><span>أحلى لُقطة.</span></h1><p className="hero-text">اختار كنبتك الجديدة من بين لُقطات ناس تانية. قطع مميزة، أسعار أذكى، وبيت بروح جديدة.</p>
      <div className="hero-search"><Search size={20}/><input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && document.getElementById("discover")?.scrollIntoView({behavior:"smooth"})} placeholder="دور على ركنة، كنبة، أو لون بتحبه…"/><button onClick={() => document.getElementById("discover")?.scrollIntoView({behavior:"smooth"})}>اكتشف <ArrowLeft size={17}/></button></div>
      <div className="hero-proof"><div className="avatar-stack"><i>م</i><i>ن</i><i>س</i><i>+</i></div><span><b>لُقطة ورا لُقطة</b><small>اختيارات تستاهل تتشاف</small></span><div className="proof-divider"/><span className="proof-stars">★★★★★<small>ذوقك… بسعر أذكى</small></span></div>
    </div><div className="hero-visual"><div className="hero-image-main"><img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=90" alt="ركنة أنيقة في غرفة معيشة"/></div><div className="floating-note"><span className="note-icon"><Sparkles size={18}/></span><span><b>كل يوم لُقطة جديدة</b><small>اكتشف اللي يناسب بيتك</small></span></div><div className="hero-stamp"><span>SMART</span><b>BUY</b><span>LIVE BETTER</span></div></div></section>

    <section className="trust-strip container"><div><ShieldCheck/><span><b>اختيارات أوضح</b><small>تفاصيل تساعدك تقرر</small></span></div><div><BadgeCheck/><span><b>حالة كل قطعة</b><small>معلومة قبل ما تشتري</small></span></div><div><Truck/><span><b>اتفاق مباشر</b><small>تواصل مع صاحب الإعلان</small></span></div><div><MapPin/><span><b>في مدينتك</b><small>لُقطات قريبة منك</small></span></div></section>

    <section className="section container" id="categories"><div className="section-heading"><div><span className="section-kicker">SHOP BY STYLE</span><h2>ابدأ من <em>ذوقك</em></h2><p>كل بيت له حكاية… اختار الستايل اللي يشبهك.</p></div><a className="text-link" href="#discover">كل اللُقطات <ArrowLeft size={17}/></a></div><div className="category-grid">{categories.map(({name,en,desc,icon:Icon,image}) => <button className={"category-card " + (category === name ? "selected" : "")} key={name} onClick={() => {setCategory(category === name ? "الكل" : name); document.getElementById("discover")?.scrollIntoView({behavior:"smooth"});}}><img src={image} alt=""/><span className="category-shade"/><span className="category-content"><span className="category-icon"><Icon size={19}/></span><small>{en}</small><b>{name}</b><span>{desc}</span></span><span className="category-arrow"><ArrowUpLeft size={18}/></span></button>)}</div></section>

    <section className="section listings-section" id="discover"><div className="container"><div className="section-heading"><div><span className="section-kicker">FRESH FINDS</span><h2>لُقطات <em>تستاهل</em></h2><p>يمكن تكون القطعة اللي مستنيها هنا.</p></div><span className="result-count">{filtered.length} لُقطات متاحة</span></div>
      <div className="filters"><label className="filter-search"><Search size={18}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="ابحث عن قطعة…"/></label><label className="filter-select"><MapPin size={17}/><select value={city} onChange={(e)=>setCity(e.target.value)}><option>كل المدن</option><option>الرياض</option><option>جدة</option><option>الدمام</option><option>مكة</option><option>الخبر</option></select><ChevronDown size={15}/></label><label className="filter-select"><SlidersHorizontal size={17}/><select value={sort} onChange={(e)=>setSort(e.target.value)}><option>الأحدث</option><option>السعر الأقل</option><option>السعر الأعلى</option></select><ChevronDown size={15}/></label>{onlyFavorites && <button className="clear-filter" onClick={()=>setOnlyFavorites(false)}>عرض الكل <X size={14}/></button>}</div>
      <div className="listing-grid">{filtered.map((item)=><article className="listing-card" key={item.id}><div className="listing-image"><img src={item.image} alt={item.title}/>{item.badge && <span className="listing-badge">{item.badge}</span>}<button className={"heart-button "+(favorites.includes(item.id)?"is-favorite":"")} onClick={()=>toggleFavorite(item.id)} aria-label="أضف للمفضلة"><Heart size={18} fill={favorites.includes(item.id)?"currentColor":"none"}/></button></div><div className="listing-info"><div className="listing-meta"><span>{item.category}</span><span className="condition"><i/> {item.condition}</span></div><h3>{item.title}</h3><div className="listing-location"><MapPin size={14}/>{item.city}</div><div className="listing-bottom"><b>{money(item.price)} <small>ر.س</small></b><button onClick={()=>alert("قريبًا: صفحة تفاصيل الإعلان والتواصل مع البائع.")}>التفاصيل <ArrowLeft size={15}/></button></div></div></article>)}</div>
      {filtered.length===0 && <div className="no-results"><Search size={28}/><b>ملقيناش لُقطات بالكلام ده</b><span>جرّب تغيّر البحث أو الفلاتر.</span><button className="button button-dark" onClick={()=>{setQuery("");setCity("كل المدن");setCategory("الكل");setOnlyFavorites(false)}}>امسح الفلاتر</button></div>}
      <div className="demo-note">* المعروض حاليًا نماذج تجريبية للتصميم، وليست إعلانات بيع فعلية.</div>
    </div></section>

    <section className="seller-banner container" id="sell"><div className="seller-art"><div className="seller-circle"/><img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85" alt="كرسي أنيق"/></div><div className="seller-copy"><span className="section-kicker">GIVE IT A NEW HOME</span><h2>قطعتك تستاهل<br/><em>صاحب جديد.</em></h2><p>عندك كنبة أو ركنة مش محتاجها؟ خليها لُقطة لحد تاني. قريبًا هتقدر تعرضها وتوصل للمشتري بسهولة.</p><a href="mailto:hello@logta.example?subject=أرغب%20في%20عرض%20قطعة%20على%20لُقطة" className="button button-light">سجّل اهتمامك <ArrowLeft size={17}/></a></div></section>

    <section className="how-section container" id="how"><div className="section-heading"><div><span className="section-kicker">SIMPLE AS THAT</span><h2>لُقطة… <em>بكل بساطة</em></h2><p>من أول تدويرة لحد ما تلاقي اللي على مزاجك.</p></div></div><div className="steps"><div><span>01</span><Search/><b>دوّر واكتشف</b><p>تصفح القطع واستخدم البحث والفلاتر.</p></div><div><span>02</span><Heart/><b>اختار لُقطتك</b><p>احفظ القطع اللي عجبتك في المفضلة.</p></div><div><span>03</span><ArrowLeft/><b>اتفق واستمتع</b><p>تواصل مع البائع واتفقوا على التفاصيل.</p></div></div></section>

    <footer className="footer"><div className="container footer-inner"><a href="#" className="brand footer-brand"><span className="brand-mark">لُ</span><span className="brand-name">لُقطة<small>LOGTA MARKET</small></span></a><p>كل قعدة وراها لُقطة.</p><span>© 2026 LOGTA. صُنع بحب لبيوت السعودية.</span></div></footer>
  </main>;
}
