
"use client";
import React, { useMemo, useState } from "react";

export default function Page() {
  return <BlendedSite />;
}

// ======== COMPONENT ========
function BlendedSite() {
  const [file, setFile] = useState(null as File | null);
  const [preview, setPreview] = useState<string | null>(null);
  const [hairType, setHairType] = useState<"straight"|"wavy"|"curly"|"coily"|"">("");
  const [goals, setGoals] = useState<string[]>([]);
  const [length, setLength] = useState<"short"|"medium"|"long"|"">("");
  const [lifestyle, setLifestyle] = useState<"low"|"normal"|"high"|"">("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [email, setEmail] = useState("");

  const products = [
    {
      id: "sea_salt",
      name: "BLENDED Sea Salt Spray",
      tagline: "Light volume • Natural texture • Air-dry friendly",
      price: 18,
      note: "Adds airy lift & beach texture. Great for wavy/curly.",
    },
    {
      id: "clay",
      name: "BLENDED Water-Based Clay",
      tagline: "Matte finish • Strong control • Reworkable",
      price: 20,
      note: "Defines & holds without grease. Ideal for texture & fades.",
    },
    {
      id: "pomade",
      name: "BLENDED Pomade",
      tagline: "Medium hold • Satin shine • Clean rinse",
      price: 19,
      note: "Slick, flexible styles. Washes out with water.",
    },
  ];

  function toggleGoal(g: string) {
    setGoals((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]));
  }

  function addToCart(id: string) {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  }
  function removeFromCart(id: string) {
    setCart((c) => {
      const n = { ...c };
      if (n[id] > 1) n[id] -= 1; else delete n[id];
      return n;
    });
  }

  const total = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const p = products.find((x) => x.id === id);
      return sum + (p ? p.price * qty : 0);
    }, 0);
  }, [cart]);

  const routine = useMemo(() => {
    const recs: string[] = [];
    const hair = hairType || "(choose hair type)";

    if (hairType === "wavy") recs.push("Start with Sea Salt Spray for lift, scrunch & diffuse 3–5min.");
    if (hairType === "curly") recs.push("Apply Sea Salt lightly + finish with Clay for definition without crunch.");
    if (hairType === "coily") recs.push("Hydrate first (leave-in), then a touch of Pomade for sheen on ends.");

    if (goals.includes("volume")) recs.push("Towel-dry → 6–8 sprays Sea Salt at roots → cold-air blow or air-dry.");
    if (goals.includes("definition")) recs.push("Emulsify pea-size Clay, rake through mid-lengths → pinch ends.");
    if (goals.includes("matte")) recs.push("Favor Clay; apply to dry hair for max matte & separation.");
    if (goals.includes("shine")) recs.push("Finish with a light film of Pomade for satin sheen.");
    if (goals.includes("hold")) recs.push("Layer Sea Salt base + Clay to lock in shape w/ reworkable hold.");
    if (goals.includes("frizz")) recs.push("Use Sea Salt on damp hair, avoid over-towel rubbing; finish smooth w/ Pomade.");

    if (length === "short") recs.push("Clipper-friendly: finger length styling; avoid heavy product buildup.");
    if (length === "medium") recs.push("Diffuse or low-heat blow; product from mid-shaft → ends.");
    if (length === "long") recs.push("Section hair; apply in layers to avoid clumping & heaviness.");

    if (lifestyle === "low") recs.push("Low-maintenance set: Sea Salt only; scrunch & go.");
    if (lifestyle === "high") recs.push("Camera-ready: Sea Salt base, Clay detail, micro-touch of Pomade on flyaways.");

    const picks = new Set<string>();
    if (goals.some((g) => ["volume", "definition", "frizz"].includes(g)) || ["wavy", "curly"].includes(hairType)) picks.add("sea_salt");
    if (goals.some((g) => ["definition", "matte", "hold"].includes(g))) picks.add("clay");
    if (goals.includes("shine") || hairType === "coily") picks.add("pomade");

    return {
      hair,
      picks: Array.from(picks),
      steps: recs.length ? recs : ["Choose your hair type, goals, length, and lifestyle to see a routine."]
    };
  }, [hairType, goals, length, lifestyle]);

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    setFile(f || null);
    if (f) setPreview(URL.createObjectURL(f));
    else setPreview(null);
  }

  const bundleSavings = routine.picks.length >= 2 ? 0.15 : 0;
  const bundleSubtotal = routine.picks.reduce((s, id) => {
    const p = products.find((x) => x.id === id);
    return s + (p ? p.price : 0);
  }, 0);
  const bundleTotal = Math.round(bundleSubtotal * (1 - bundleSavings) * 100) / 100;

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-30 bg-white/70 backdrop-blur border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-xl bg-black" />
            <span className="font-bold tracking-widest">BLENDED</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#consult" className="hover:opacity-70">Consultation</a>
            <a href="#products" className="hover:opacity-70">Products</a>
            <a href="#bundle" className="hover:opacity-70">Bundles</a>
            <a href="#subscribe" className="hover:opacity-70">Updates</a>
          </nav>
          <div className="text-sm font-medium">Cart · ${total.toFixed(2)}</div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Barber-Engineered Haircare<br/>for Texture, Waves & Curls</h1>
            <p className="mt-4 text-neutral-600">Built in the chair, not the boardroom. Upload a selfie or take a 30-second quiz. Get a personalized routine—and grab the exact products to nail it.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#consult" className="px-5 py-3 rounded-2xl bg-black text-white font-semibold shadow-md hover:scale-[1.01] transition">Start Free Consultation</a>
              <a href="#products" className="px-5 py-3 rounded-2xl border border-neutral-300 font-semibold hover:bg-white">Shop Bestsellers</a>
            </div>
            <p className="mt-3 text-xs text-neutral-500">MVP preview • AI face analysis coming soon</p>
          </div>
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-neutral-200">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-neutral-200 to-neutral-100 grid place-items-center text-neutral-500">
              <span>Hero Visual / Client Before→After</span>
            </div>
          </div>
        </div>
      </section>

      <section id="consult" className="border-t border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-6">
              <h2 className="text-2xl font-bold">1) Optional: Upload a Selfie</h2>
              <p className="text-neutral-600 mt-1">A clear front-facing photo helps us tailor style ideas. Not stored in this demo.</p>
              <label className="mt-4 block">
                <input type="file" accept="image/*" onChange={onFileChange} className="hidden" id="selfie" />
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black text-white cursor-pointer">Upload Image</span>
              </label>
              {preview && (
                <div className="mt-4">
                  <img src={preview} alt="preview" className="w-full max-w-sm rounded-2xl border" />
                </div>
              )}
            </div>
            <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-6">
              <h2 className="text-2xl font-bold">2) Tell Us About Your Hair</h2>
              <div className="mt-4 grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-semibold">Hair Type</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(["straight","wavy","curly","coily"]) as const}.map((t) => (
                      <button key={t} onClick={() => setHairType(t)} className={`px-3 py-2 rounded-xl border ${hairType===t?"bg-black text-white border-black":"border-neutral-300"}`}>{t}</button>
                    ))
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold">Length</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(["short","medium","long"]) as const}.map((t) => (
                      <button key={t} onClick={() => setLength(t)} className={`px-3 py-2 rounded-xl border ${length===t?"bg-black text-white border-black":"border-neutral-300"}`}>{t}</button>
                    ))
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="text-sm font-semibold">Goals</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["volume","definition","matte","shine","hold","frizz"].map((g) => (
                    <button key={g} onClick={() => toggleGoal(g)} className={`px-3 py-2 rounded-xl border ${goals.includes(g)?"bg-black text-white border-black":"border-neutral-300"}`}>{g}</button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <label className="text-sm font-semibold">Lifestyle</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[{k:"low",label:"Low-maintenance"},{k:"normal",label:"Normal"},{k:"high",label:"Camera-ready"}].map(({k,label}) => (
                    <button key={k} onClick={() => setLifestyle(k as any)} className={`px-3 py-2 rounded-xl border ${lifestyle===k?"bg-black text-white border-black":"border-neutral-300"}`}>{label}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 bg-white border border-neutral-200 rounded-3xl p-6">
              <h3 className="text-xl font-bold">Your Routine</h3>
              <p className="text-neutral-600 text-sm mt-1">Hair type: <span className="font-medium">{routine.hair}</span></p>
              <ul className="mt-4 space-y-2 list-disc pl-5">
                {routine.steps.map((s, i) => (
                  <li key={i} className="text-sm">{s}</li>
                ))}
              </ul>
            </div>
            <div id="bundle" className="bg-black text-white rounded-3xl p-6">
              <h3 className="text-xl font-bold">Recommended Kit</h3>
              <p className="mt-1 text-sm opacity-80">Auto-built from your goals. {bundleSavings>0?`Bundle saves ${(bundleSavings*100).toFixed(0)}%`:""}</p>
              <div className="mt-4 space-y-3">
                {routine.picks.length===0 && <p className="text-sm opacity-80">Pick some goals to see your kit.</p>}
                {routine.picks.map((id) => {
                  const p = products.find((x)=>x.id===id)!;
                  return (
                    <div key={id} className="flex items-center justify-between gap-3 bg-white/10 rounded-2xl p-3">
                      <div>
                        <div className="font-semibold">{p.name}</div>
                        <div className="text-xs opacity-80">${p.price.toFixed(2)}</div>
                      </div>
                      <button onClick={()=>addToCart(id)} className="px-3 py-2 rounded-xl bg-white text-black text-sm font-semibold">Add</button>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 border-t border-white/20 pt-3 text-sm">
                <div className="flex items-center justify-between"><span>Subtotal</span><span>${bundleSubtotal.toFixed(2)}</span></div>
                {bundleSavings>0 && (
                  <div className="flex items-center justify-between"><span>Savings</span><span>-{(bundleSubtotal-bundleTotal).toFixed(2)}</span></div>
                )}
                <div className="flex items-center justify-between font-bold mt-1"><span>Total</span><span>${(bundleSavings>0?bundleTotal:bundleSubtotal).toFixed(2)}</span></div>
                <button onClick={()=>alert("Checkout coming soon – connect Stripe/Shopify.")} className="mt-4 w-full px-4 py-3 rounded-2xl bg-white text-black font-semibold">Checkout</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold">Bestsellers</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-white border border-neutral-200 rounded-3xl p-6 flex flex-col">
                <div className="aspect-square rounded-2xl bg-neutral-100 grid place-items-center text-neutral-500">Product Visual</div>
                <h3 className="mt-4 font-bold text-lg">{p.name}</h3>
                <p className="text-sm text-neutral-600">{p.tagline}</p>
                <p className="mt-2 text-sm text-neutral-500">{p.note}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold">${p.price.toFixed(2)}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={()=>removeFromCart(p.id)} className="size-9 grid place-items-center rounded-xl border">−</button>
                    <button onClick={()=>addToCart(p.id)} className="px-4 py-2 rounded-xl bg-black text-white font-semibold">Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="subscribe" className="border-t border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold">Get your personalized plan by email</h2>
            <p className="text-neutral-600 mt-2">We’ll send your routine and a launch-day discount. No spam.</p>
          </div>
          <form onSubmit={(e)=>{e.preventDefault(); alert(`Thanks! We\\'ll send your plan to ${email}. Connect to Klaviyo/Mailchimp in prod.`);}} className="bg-neutral-50 border border-neutral-200 rounded-3xl p-4 flex gap-3">
            <input required type="email" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} className="flex-1 bg-white rounded-2xl px-4 py-3 border border-neutral-300 focus:outline-none"/>
            <button className="px-5 py-3 rounded-2xl bg-black text-white font-semibold">Send</button>
          </form>
        </div>
      </section>

      <footer className="border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-neutral-500 flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} BLENDED • Barber-engineered haircare</span>
          <div className="flex items-center gap-4">
            <a className="hover:opacity-70" href="#">Shipping & Returns</a>
            <a className="hover:opacity-70" href="#">Privacy</a>
            <a className="hover:opacity-70" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
