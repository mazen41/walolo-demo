"use client";
import {useMemo,useState} from "react";
import {IMAGES} from "./images";
const GOVS=[["القاهرة","Cairo",60],["الجيزة","Giza",60],["القليوبية","Qalyubia",65],["الإسكندرية","Alexandria",75],["البحيرة","Beheira",80],["الغربية","Gharbia",75],["المنوفية","Monufia",75],["الدقهلية","Dakahlia",80],["دمياط","Damietta",85],["بورسعيد","Port Said",85],["الإسماعيلية","Ismailia",80],["السويس","Suez",80],["الشرقية","Sharqia",75],["كفر الشيخ","Kafr El Sheikh",85],["الفيوم","Fayoum",85],["بني سويف","Beni Suef",90],["المنيا","Minya",100],["أسيوط","Asyut",110],["سوهاج","Sohag",115],["قنا","Qena",125],["الأقصر","Luxor",135],["أسوان","Aswan",145],["البحر الأحمر","Red Sea",150],["الوادي الجديد","New Valley",160],["مطروح","Matrouh",140],["شمال سيناء","North Sinai",150],["جنوب سيناء","South Sinai",160]];
const PRODUCTS=[{"id": "w1", "img": "w1", "cat": "coats", "price": 1850, "real": 0, "tag": 1, "tagAr": "جديد — 15 ديسمبر", "tagEn": "New — 15 Dec", "ar": "كوت بني بياقة وأساور فرو", "en": "Brown coat with faux-fur collar & cuffs"}, {"id": "w2", "img": "w2", "cat": "knit", "price": 1650, "real": 0, "tag": 1, "tagAr": "الأكثر طلبًا", "tagEn": "Most wanted", "ar": "فستان تريكو عنابي طويل بأزرار أمامية", "en": "Burgundy long knit dress, frog closures"}, {"id": "w3", "img": "w3", "cat": "coats", "price": 1750, "real": 0, "tag": 1, "tagAr": "خصم 20% في البوست", "tagEn": "20% off in post", "ar": "جاكيت شيرلينج بني أوفرسايز", "en": "Oversized brown shearling jacket"}, {"id": "w4", "img": "w4", "cat": "knit", "price": 1250, "real": 0, "tag": 0, "tagAr": "", "tagEn": "", "ar": "كارديجان تريكو بأزرار دهبي — بيج وبني", "en": "Knit cardigan with gold buttons — beige & brown"}, {"id": "w5", "img": "w5", "cat": "knit", "price": 950, "real": 0, "tag": 0, "tagAr": "", "tagEn": "", "ar": "توب تريكو بيج برباط جانبي", "en": "Beige ribbed knit top with side tie"}, {"id": "w6", "img": "w6", "cat": "coats", "price": 1450, "real": 0, "tag": 1, "tagAr": "كولكشن الخريف", "tagEn": "Fall collection", "ar": "جاكيتات تايلورد قصيرة — ألوان متعددة", "en": "Short tailored jackets — multiple colours"}];
const T={"ar": {"dir": "rtl", "ribbon": "نسخة تجريبية (Demo) لمتجر WALOLO — الأسعار تقديرية للعرض فقط وليست أسعار البراند الرسمية", "shop": "التسوق", "story": "حكاية WALOLO", "help": "الشحن والدفع", "cart": "السلة", "lang": "EN", "kicker": "ملابس نسائية · شحن لكل مصر", "h1a": "قطعة متخيطة على مقاسك،", "h1b": "مش على مقاس الترند.", "sub": "WALOLO بيقدّم كوتات وجاكيتات وفساتين تريكو بقصّات مظبوطة وخامات شتوية تقيلة، بمقاسات S لحد XL. هنا تطلبي بالمقاس والعنوان على طول — من غير رسايل وانتظار.", "cta1": "شوفي الكولكشن", "cta2": "إزاي أطلب؟", "t1": "80K", "t1s": "متابعة على إنستجرام", "t2": "S–XL", "t2s": "مقاسات كل قطعة", "t3": "27 محافظة", "t3s": "شحن لكل مصر", "t4": "عند الاستلام", "t4s": "أو إنستاباي / كارت", "shopH": "كولكشن الشتا", "shopSub": "صور حقيقية من بوستات WALOLO. البراند مش بينشر أسعار في الكابشن، فكل الأسعار هنا تقديرية للنسخة التجريبية ومتعلّم عليها كده.", "all": "الكل", "coats": "كوتات وجاكيتات", "knit": "تريكو وفساتين", "est": "سعر تقديري — Demo", "real": "السعر من الصورة", "add": "ضيفي للسلة", "added": "اتضاف ✓", "egp": "ج.م", "storyH": "مين WALOLO؟", "storyP": "WALOLO براند ملابس نسائية مصري بيبيع من إنستجرام: «DM us to order — shipping all over Egypt»، بمقاسات S لحد XL في كل بوست. اللوك بتاعه ثابت: قصّات تايلورد، ألوان ترابية وبني وعنابي، أزرار دهبي، وتصوير على حجر طبيعي. المتجر التجريبي ده بيحوّل طلب الرسايل لطلب مباشر كامل.", "helpH": "المقاسات والشحن والدفع", "helpP": "كل قطعة بمقاسات S وM وL وXL زي ما البراند بينشر. الشحن لكل محافظات مصر الـ27 وبيتحسب حسب المحافظة في صفحة الطلب. الدفع عند الاستلام، أو إنستاباي، أو كارت (تجريبي في النسخة دي — مش هيتخصم أي مبلغ).", "cartH": "سلتك", "empty": "السلة فاضية لسه", "subtotal": "المجموع الفرعي", "shipping": "الشحن", "total": "الإجمالي", "shipLater": "بيتحسب في صفحة الطلب", "checkout": "كمّلي الطلب", "remove": "شيلي", "cont": "كمّلي تسوق", "coH": "إتمام الطلب", "name": "الاسم بالكامل", "mobile": "رقم الموبايل", "email": "الإيميل", "gov": "المحافظة", "govPh": "اختاري المحافظة", "city": "المدينة / المركز", "area": "الحي / المنطقة", "street": "الشارع ورقم العمارة والشقة", "notes": "ملاحظات (اختياري)", "payH": "طريقة الدفع", "cod": "الدفع عند الاستلام", "instapay": "إنستاباي (InstaPay)", "card": "كارت بنكي — تجريبي", "cardNote": "في النسخة التجريبية دي مش هيتخصم أي مبلغ من الكارت.", "place": "أكّدي الطلب", "back": "رجوع للمتجر", "eName": "اكتبي الاسم", "eMobile": "رقم مصري صحيح: 01 وبعده 9 أرقام", "eEmail": "إيميل صحيح مطلوب", "eGov": "اختاري المحافظة", "eCity": "اكتبي المدينة", "eArea": "اكتبي الحي", "eStreet": "اكتبي العنوان بالتفصيل", "okH": "طلبك وصل", "okP": "هنأكد معاكي على الموبايل قبل الشحن. ده رقم طلبك:", "okName": "الاسم", "okGov": "المحافظة", "okPay": "الدفع", "okTotal": "الإجمالي", "foot": "WALOLO — ملابس نسائية، مصر. نسخة تجريبية للعرض فقط وليست المتجر الرسمي؛ كل الأسعار تقديرية وليست رسمية، ولا تُنفَّذ طلبات حقيقية من هذه الصفحة.", "size": "المقاس"}, "en": {"dir": "ltr", "ribbon": "Demo store concept for WALOLO — prices are estimated for display only, not the brand's official prices", "shop": "Shop", "story": "About WALOLO", "help": "Shipping & payment", "cart": "Cart", "lang": "عربي", "kicker": "Women's wear · Shipping all over Egypt", "h1a": "Cut to fit you,", "h1b": "not the trend.", "sub": "WALOLO makes tailored coats, jackets and knit dresses in heavy winter fabrics, sizes S to XL. Here you order with size and address in one go — no DMs, no waiting.", "cta1": "Shop the collection", "cta2": "How to order", "t1": "80K", "t1s": "Instagram followers", "t2": "S–XL", "t2s": "Every piece, every size", "t3": "27 governorates", "t3s": "Shipping across Egypt", "t4": "Cash on delivery", "t4s": "Or InstaPay / card", "shopH": "Winter collection", "shopSub": "Real photos from WALOLO posts. The brand does not publish prices in captions, so every price here is an estimated demo price and labelled as such.", "all": "All", "coats": "Coats & jackets", "knit": "Knit & dresses", "est": "Estimated demo price", "real": "Price from photo", "add": "Add to cart", "added": "Added ✓", "egp": "EGP", "storyH": "Who is WALOLO?", "storyP": "WALOLO is an Egyptian women's wear brand selling through Instagram — 'DM us to order, shipping all over Egypt' — with S to XL on every post. Its look is consistent: tailored cuts, earthy browns and burgundy, gold buttons, shot against natural stone. This demo turns DM ordering into a complete direct checkout.", "helpH": "Sizes, shipping & payment", "helpP": "Every piece in S, M, L and XL, as the brand posts. Shipping to all 27 Egyptian governorates, calculated by governorate at checkout. Pay cash on delivery, InstaPay, or card (demo here — nothing is charged).", "cartH": "Your cart", "empty": "Your cart is still empty", "subtotal": "Subtotal", "shipping": "Shipping", "total": "Total", "shipLater": "Calculated at checkout", "checkout": "Checkout", "remove": "Remove", "cont": "Continue shopping", "coH": "Checkout", "name": "Full name", "mobile": "Mobile number", "email": "Email", "gov": "Governorate", "govPh": "Choose governorate", "city": "City / district", "area": "Area / neighbourhood", "street": "Street, building & flat", "notes": "Notes (optional)", "payH": "Payment method", "cod": "Cash on delivery", "instapay": "InstaPay", "card": "Bank card — demo", "cardNote": "In this demo version no amount is charged to any card.", "place": "Place order", "back": "Back to store", "eName": "Enter your name", "eMobile": "Valid Egyptian mobile: 01 + 9 digits", "eEmail": "Valid email required", "eGov": "Choose a governorate", "eCity": "Enter your city", "eArea": "Enter your area", "eStreet": "Enter your full address", "okH": "Order received", "okP": "We will confirm on your mobile before shipping. Your order number:", "okName": "Name", "okGov": "Governorate", "okPay": "Payment", "okTotal": "Total due", "foot": "WALOLO — women's wear, Egypt. Demo concept only, not the official store; all prices are estimated, not official, and no real orders are fulfilled here.", "size": "Size"}};
export default function Page(){
 const [lang,setLang]=useState("ar"); const t=T[lang];
 const [cart,setCart]=useState([]); const [sizes,setSizes]=useState({});
 const [view,setView]=useState("shop"); const [cat,setCat]=useState("all");
 const [form,setForm]=useState({name:"",mobile:"",email:"",gov:"",city:"",area:"",street:"",notes:"",pay:"cod"});
 const [errs,setErrs]=useState({}); const [order,setOrder]=useState(null); const [added,setAdded]=useState("");
 const ship=form.gov===""?0:GOVS[+form.gov][2];
 const sub=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const list=useMemo(()=>cat==="all"?PRODUCTS:PRODUCTS.filter(p=>p.cat===cat),[cat]);
 const add=p=>{const size=sizes[p.id]||"M";setCart(c=>{const k=p.id+size;const ex=c.find(i=>i.key===k);
   return ex?c.map(i=>i.key===k?{...i,qty:i.qty+1}:i):[...c,{key:k,id:p.id,size,qty:1,price:p.price,img:p.img,ar:p.ar,en:p.en}]});setAdded(p.id);setTimeout(()=>setAdded(""),1200);};
 const place=()=>{const e={};
   if(form.name.trim().length<3)e.name=t.eName;
   if(!/^01[0125][0-9]{8}$/.test(form.mobile.trim()))e.mobile=t.eMobile;
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))e.email=t.eEmail;
   if(form.gov==="")e.gov=t.eGov;
   if(!form.city.trim())e.city=t.eCity; if(!form.area.trim())e.area=t.eArea; if(form.street.trim().length<5)e.street=t.eStreet;
   setErrs(e); if(Object.keys(e).length)return;
   setOrder({no:"WALOLO-"+Math.floor(100000+Math.random()*900000),total:sub+ship}); setView("done"); window.scrollTo(0,0);};
 const F=(k,label,type="text",ph="")=>(<label className="fld"><span>{label}</span>
   <input type={type} value={form[k]} placeholder={ph} onChange={e=>setForm({...form,[k]:e.target.value})}/>
   {errs[k]&&<em>{errs[k]}</em>}</label>);
 return(<div dir={t.dir} lang={lang} className="wrap">
  <div className="ribbon">{t.ribbon}</div>
  <header className="top"><a className="logo" href="#" onClick={e=>{e.preventDefault();setView("shop");}}>WALOLO<span>.</span></a>
   <nav><a href="#shop" onClick={()=>setView("shop")}>{t.shop}</a><a href="#story" onClick={()=>setView("shop")}>{t.story}</a><a href="#help" onClick={()=>setView("shop")}>{t.help}</a></nav>
   <div className="topbtns"><button className="ghost" onClick={()=>setLang(lang==="ar"?"en":"ar")}>{t.lang}</button>
   <button className="cartbtn" onClick={()=>setView("cart")}>{t.cart} ({cart.reduce((s,i)=>s+i.qty,0)})</button></div></header>

  {view==="shop"&&(<main>
   <section className="hero"><div className="heroTx"><p className="kicker">{t.kicker}</p>
    <h1>{t.h1a}<br/><span>{t.h1b}</span></h1><p className="sub">{t.sub}</p>
    <div className="ctas"><a className="btn" href="#shop">{t.cta1}</a><a className="btn alt" href="#help">{t.cta2}</a></div>
    <div className="stats">{[[t.t1,t.t1s],[t.t2,t.t2s],[t.t3,t.t3s],[t.t4,t.t4s]].map((s,i)=>(<div key={i}><b>{s[0]}</b><small>{s[1]}</small></div>))}</div></div>
    <div className="heroImgs"><img src={IMAGES.hero} alt={t.h1a}/><img className="hero2" src={IMAGES.hero2} alt=""/></div></section>

   <section id="shop" className="shop"><h2>{t.shopH}</h2><p className="shopSub">{t.shopSub}</p>
    <div className="cats">{["all", "coats", "knit"].map(c=>(<button key={c} className={cat===c?"on":""} onClick={()=>setCat(c)}>{t[c]}</button>))}</div>
    <div className="grid">{list.map(p=>(<article className="card" key={p.id}>
      <div className="ph"><img src={IMAGES[p.img]} alt={lang==="ar"?p.ar:p.en}/>{p.tag&&<span className="tag">{lang==="ar"?p.tagAr:p.tagEn}</span>}</div>
      <h3>{lang==="ar"?p.ar:p.en}</h3>
      <p className="price">{p.price.toLocaleString()} {t.egp} <small>{p.real?t.real:t.est}</small></p>
      <div className="sizes"><span>{t.size}</span>{["S","M","L","XL"].map(s=>(<button key={s} className={(sizes[p.id]||"M")===s?"on":""} onClick={()=>setSizes({...sizes,[p.id]:s})}>{s}</button>))}</div>
      <button className="btn wide" onClick={()=>add(p)}>{added===p.id?t.added:t.add}</button></article>))}</div></section>

   <section id="story" className="band"><h2>{t.storyH}</h2><p>{t.storyP}</p></section>
   <section id="help" className="band alt2"><h2>{t.helpH}</h2><p>{t.helpP}</p></section>
  </main>)}

  {view==="cart"&&(<main className="panel"><h2>{t.cartH}</h2>
   {cart.length===0?<><p>{t.empty}</p><button className="btn" onClick={()=>setView("shop")}>{t.cont}</button></>:
   <>{cart.map(i=>(<div className="row" key={i.key}><img src={IMAGES[i.img]} alt=""/>
     <div className="rowTx"><b>{lang==="ar"?i.ar:i.en}</b><small>{t.size}: {i.size} · {i.price.toLocaleString()} {t.egp}</small></div>
     <div className="qty"><button onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><span>{i.qty}</span>
     <button onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:x.qty+1}:x))}>+</button></div>
     <button className="ghost" onClick={()=>setCart(cart.filter(x=>x.key!==i.key))}>{t.remove}</button></div>))}
    <div className="totals"><p><span>{t.subtotal}</span><b>{sub.toLocaleString()} {t.egp}</b></p>
    <p><span>{t.shipping}</span><b>{t.shipLater}</b></p></div>
    <button className="btn wide" onClick={()=>{setView("checkout");window.scrollTo(0,0);}}>{t.checkout}</button>
    <button className="ghost wide2" onClick={()=>setView("shop")}>{t.cont}</button></>}
  </main>)}

  {view==="checkout"&&(<main className="panel"><h2>{t.coH}</h2>
   <div className="form">{F("name",t.name)}{F("mobile",t.mobile,"tel","01xxxxxxxxx")}{F("email",t.email,"email","name@email.com")}
    <label className="fld"><span>{t.gov}</span><select value={form.gov} onChange={e=>setForm({...form,gov:e.target.value})}>
     <option value="">{t.govPh}</option>{GOVS.map((g,i)=>(<option key={i} value={i}>{lang==="ar"?g[0]:g[1]} — {g[2]} {t.egp}</option>))}</select>
     {errs.gov&&<em>{errs.gov}</em>}</label>
    {F("city",t.city)}{F("area",t.area)}{F("street",t.street)}{F("notes",t.notes)}</div>
   <h3>{t.payH}</h3><div className="pays">
    {[["cod",t.cod],["instapay",t.instapay],["card",t.card]].map(([v,l])=>(
     <label key={v} className={form.pay===v?"pay on":"pay"}><input type="radio" name="pay" checked={form.pay===v} onChange={()=>setForm({...form,pay:v})}/>{l}</label>))}
   </div>{form.pay==="card"&&<p className="note">{t.cardNote}</p>}
   <div className="totals"><p><span>{t.subtotal}</span><b>{sub.toLocaleString()} {t.egp}</b></p>
    <p><span>{t.shipping}</span><b>{ship?ship.toLocaleString()+" "+t.egp:t.shipLater}</b></p>
    <p className="grand"><span>{t.total}</span><b>{(sub+ship).toLocaleString()} {t.egp}</b></p></div>
   <button className="btn wide" onClick={place}>{t.place}</button>
   <button className="ghost wide2" onClick={()=>setView("shop")}>{t.back}</button></main>)}

  {view==="done"&&order&&(<main className="panel done"><h2>{t.okH}</h2><p>{t.okP}</p>
   <p className="orderno">{order.no}</p>
   <div className="totals"><p><span>{t.okName}</span><b>{form.name}</b></p>
   <p><span>{t.okGov}</span><b>{lang==="ar"?GOVS[+form.gov][0]:GOVS[+form.gov][1]}</b></p>
   <p><span>{t.okPay}</span><b>{form.pay==="cod"?t.cod:form.pay==="instapay"?t.instapay:t.card}</b></p>
   <p className="grand"><span>{t.okTotal}</span><b>{order.total.toLocaleString()} {t.egp}</b></p></div>
   <button className="btn" onClick={()=>{setCart([]);setView("shop");}}>{t.cont}</button></main>)}

  <footer>{t.foot}<br/><a href="https://www.instagram.com/walolo_eg/" target="_blank" rel="noreferrer">Instagram @walolo_eg</a></footer>
 </div>);}
