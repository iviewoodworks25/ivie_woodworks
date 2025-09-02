import React, { useEffect, useMemo, useState } from "react";

// --- Quick config you can change ---
const CONFIG = {
  businessName: "Ivie Woodworks",
  tagline: "Handcrafted wood décor & gifts from Missouri",
  phoneHuman: "573-507-5941",
  phoneSMS: "+15735075941",
  facebookUrl: "https://facebook.com/iviewoodworks",
  location: "St. Francois County, Missouri",
  shippingNote:
    "Made-to-order items typically ship in 5–10 business days. Local pickup available by appointment.",
  // NEW: your live domain and optional analytics ID
  siteUrl: "https://iviewoodworks.com",
  gaMeasurementId: "", // e.g. "G-XXXXXX" (leave blank to disable)
};

// --- Sample product catalog (edit freely) ---
const INITIAL_PRODUCTS = [
  {
    id: "star-shelf",
    name: "Wooden Star Shelf",
    price: 65,
    category: "Wall Decor",
    description:
      "Freestanding or wall-mounted star shelf. Perfect for candles or small décor.",
    tags: ["fall", "shelf", "gift"],
    color: "from-amber-200 to-amber-400",
  },
  {
    id: "curved-lantern",
    name: "Curved Wooden Lantern",
    price: 55,
    category: "Lighting",
    description:
      "Unique curved frame with forest silhouette. Looks great with LED candles.",
    tags: ["lantern", "forest", "unique"],
    color: "from-sky-200 to-cyan-300",
  },
  {
    id: "walnut-jewelry-box",
    name: "Walnut Jewelry Box",
    price: 120,
    category: "Boxes",
    description:
      "Solid walnut box with smooth lid action and soft lining. Heirloom quality.",
    tags: ["walnut", "box", "gift"],
    color: "from-stone-300 to-zinc-400",
  },
  {
    id: "grinch-stocking-hanger",
    name: "Grinch Stocking Hanger",
    price: 35,
    category: "Holiday",
    description:
      "Playful mantel hanger inspired by a classic green grump. Dog version available!",
    tags: ["christmas", "stocking", "fun"],
    color: "from-lime-200 to-emerald-300",
  },
  {
    id: "flag-with-army",
    name: "Wooden Flag (Army)",
    price: 150,
    category: "Wall Decor",
    description:
      "Hand-striped, torched finish with routed emblem. Custom branches available.",
    tags: ["flag", "patriotic"],
    color: "from-red-200 to-rose-300",
  },
];

// --- Utilities ---
const money = (n) => `$${n.toFixed(2)}`;
const smsLink = (text) => `sms:${CONFIG.phoneSMS}?&body=${encodeURIComponent(text)}`;

// --- UI Primitives (icons as inline SVG to avoid external deps) ---
const IconCart = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 12.39A2 2 0 0 0 9.62 15H19a2 2 0 0 0 2-1.65l1.38-7.59H6" />
  </svg>
);

const IconMenu = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M3 12h18M3 6h18M3 18h18" />
  </svg>
);

const IconClose = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const IconFacebook = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.2l-.4 3h-1.8v7A10 10 0 0 0 22 12z" />
  </svg>
);

// --- Components ---
function Header({ onOpenCart, cartCount }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
          </button>
          <a href="#top" className="font-black tracking-tight text-xl md:text-2xl">{CONFIG.businessName}</a>
          <span className="hidden md:inline text-sm text-zinc-500 border-l pl-3 ml-3">{CONFIG.tagline}</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a className="hover:text-zinc-900 text-zinc-600" href="#shop">Shop</a>
          <a className="hover:text-zinc-900 text-zinc-600" href="#custom">Custom Orders</a>
          <a className="hover:text-zinc-900 text-zinc-600" href="#about">About</a>
          <a className="hover:text-zinc-900 text-zinc-600" href="#contact">Contact</a>
          <button onClick={onOpenCart} className="relative p-2 rounded-xl border hover:shadow">
            <IconCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 text-xs bg-black text-white rounded-full px-1.5 py-0.5">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
        {/* Mobile tray */}
        {open && (
          <div className="md:hidden absolute left-0 right-0 top-full bg-white border-b">
            <div className="max-w-6xl mx-auto px-4 py-2 flex flex-col">
              <a className="py-2" href="#shop" onClick={() => setOpen(false)}>Shop</a>
              <a className="py-2" href="#custom" onClick={() => setOpen(false)}>Custom Orders</a>
              <a className="py-2" href="#about" onClick={() => setOpen(false)}>About</a>
              <a className="py-2" href="#contact" onClick={() => setOpen(false)}>Contact</a>
              <button onClick={() => { setOpen(false); onOpenCart(); }} className="py-2 flex items-center gap-2">
                <IconCart className="h-5 w-5" /> View Cart ({cartCount})
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Handcrafted pieces that feel like home
          </h1>
          <p className="mt-4 text-zinc-600 text-lg">
            Small-batch woodworking built to last. Browse ready-to-ship items or request a custom build.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#shop" className="px-5 py-3 rounded-2xl bg-black text-white hover:opacity-90">Shop featured</a>
            <a href="#custom" className="px-5 py-3 rounded-2xl border hover:shadow">Start a custom order</a>
          </div>
          <p className="mt-6 text-sm text-zinc-500">{CONFIG.shippingNote}</p>
        </div>
        <div className="aspect-[4/3] rounded-3xl border shadow-sm bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
          <div className="p-6 text-center">
            <div className="text-7xl">🪵</div>
            <p className="mt-4 font-medium">Built in {CONFIG.location}</p>
            <a href={CONFIG.facebookUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-black">
              <IconFacebook className="h-4 w-4" /> facebook.com/iviewoodworks
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onSelect, onAdd }) {
  return (
    <div className="group rounded-2xl border bg-white hover:shadow-sm transition overflow-hidden">
      <div className={`h-40 bg-gradient-to-br ${product.color} flex items-center justify-center`}> 
        <span className="text-zinc-700/70 text-sm">Add your photo later</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold leading-tight">{product.name}</h3>
            <p className="text-sm text-zinc-500">{product.category}</p>
          </div>
          <span className="font-semibold">{money(product.price)}</span>
        </div>
        <p className="mt-2 text-sm text-zinc-600 line-clamp-2">{product.description}</p>
        <div className="mt-3 flex gap-2">
          <button onClick={() => onSelect(product)} className="px-4 py-2 text-sm rounded-xl border hover:shadow">Details</button>
          <button onClick={() => onAdd(product)} className="px-4 py-2 text-sm rounded-xl bg-black text-white hover:opacity-90">Add to cart</button>
        </div>
      </div>
    </div>
  );
}

function Shop({ products, onSelect, onAdd }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map(p => p.category)))], [products]);

  const filtered = products.filter(p => {
    const matchQ = !q || [p.name, p.description, p.category, ...(p.tags||[])].join(" ").toLowerCase().includes(q.toLowerCase());
    const matchC = cat === "All" || p.category === cat;
    return matchQ && matchC;
  });

  return (
    <section id="shop" className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">Shop</h2>
          <p className="text-zinc-600">Ready-to-ship items and popular made-to-order builds.</p>
        </div>
        <div className="flex gap-2">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search products" className="px-4 py-2 rounded-xl border w-56" />
          <select value={cat} onChange={(e)=>setCat(e.target.value)} className="px-4 py-2 rounded-xl border">
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} onSelect={onSelect} onAdd={onAdd} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center text-zinc-500 border rounded-2xl p-10">No matches. Try another search.</div>
        )}
      </div>
    </section>
  );
}

function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end md:items-center md:justify-center" onClick={onClose}>
      <div className="w-full md:max-w-xl bg-white rounded-t-3xl md:rounded-3xl overflow-hidden" onClick={(e)=>e.stopPropagation()}>
        <div className={`h-48 bg-gradient-to-br ${product.color}`} />
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold leading-tight">{product.name}</h3>
              <p className="text-sm text-zinc-500">{product.category}</p>
            </div>
            <span className="text-lg font-semibold">{money(product.price)}</span>
          </div>
          <p className="mt-3 text-zinc-700">{product.description}</p>
          {product.tags?.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded-full bg-zinc-100 border">#{t}</span>)}
            </div>
          ) : null}
          <div className="mt-5 flex gap-3">
            <button onClick={()=>onAdd(product)} className="px-5 py-2.5 rounded-2xl bg-black text-white">Add to cart</button>
            <button onClick={onClose} className="px-5 py-2.5 rounded-2xl border">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, items, onChangeQty, onRemove, onCheckout }) {
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  return (
    <div className={`fixed inset-0 z-50 transition ${open ? "" : "pointer-events-none"}`}>
      {/* Backdrop */}
      <div className={`absolute inset-0 bg-black/40 ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      {/* Panel */}
      <aside className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl border-l transform transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-4 flex items-center justify-between border-b">
          <h3 className="font-bold">Your Cart</h3>
          <button onClick={onClose} className="p-2" aria-label="Close cart"><IconClose className="h-5 w-5" /></button>
        </div>
        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-180px)]">
          {items.length === 0 ? (
            <p className="text-zinc-500">Your cart is empty.</p>
          ) : (
            items.map((it) => (
              <div key={it.id} className="flex gap-3 items-center border rounded-2xl p-3">
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${it.color}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="truncate">
                      <p className="font-medium truncate">{it.name}</p>
                      <p className="text-xs text-zinc-500">{money(it.price)}</p>
                    </div>
                    <button onClick={() => onRemove(it.id)} className="text-sm text-zinc-500 hover:text-black">Remove</button>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <button className="px-2 py-1 rounded-lg border" onClick={()=>onChangeQty(it.id, Math.max(1, it.qty-1))}>–</button>
                    <span className="w-8 text-center">{it.qty}</span>
                    <button className="px-2 py-1 rounded-lg border" onClick={()=>onChangeQty(it.id, it.qty+1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="p-4 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-600">Subtotal</span>
            <span className="font-semibold">{money(subtotal)}</span>
          </div>
          <button onClick={onCheckout} disabled={items.length===0} className="mt-3 w-full px-5 py-3 rounded-2xl bg-black text-white disabled:opacity-50">Checkout</button>
          <p className="mt-2 text-xs text-zinc-500">Taxes & shipping calculated after we confirm your order.</p>
        </div>
      </aside>
    </div>
  );
}

function CheckoutModal({ open, onClose, items }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const orderText = useMemo(() => {
    const lines = [
      `Order for ${CONFIG.businessName}`,
      `Name: ${name}`,
      phone ? `Customer phone: ${phone}` : undefined,
      address ? `Address: ${address}` : undefined,
      `Items:`,
      ...items.map((it) => `• ${it.qty} x ${it.name} — ${money(it.price)} each`),
      `Subtotal: ${money(items.reduce((s, it) => s + it.price * it.qty, 0))}`,
      notes ? `Notes: ${notes}` : undefined,
    ].filter(Boolean);
    return lines.join("\n");
  }, [name, address, phone, notes, items]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end md:items-center md:justify-center" onClick={onClose}>
      <div className="w-full md:max-w-xl bg-white rounded-t-3xl md:rounded-3xl overflow-hidden" onClick={(e)=>e.stopPropagation()}>
        <div className="p-5 border-b">
          <h3 className="text-lg font-bold">Checkout</h3>
          <p className="text-sm text-zinc-600">Send us your order by text message or Facebook Messenger. We'll confirm total & pickup/shipping.</p>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-sm">Your name</label>
            <input value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 w-full px-4 py-2 rounded-xl border" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="text-sm">Phone (optional)</label>
            <input value={phone} onChange={(e)=>setPhone(e.target.value)} className="mt-1 w-full px-4 py-2 rounded-xl border" placeholder="555-555-5555" />
          </div>
          <div>
            <label className="text-sm">Shipping address (optional)</label>
            <textarea value={address} onChange={(e)=>setAddress(e.target.value)} className="mt-1 w-full px-4 py-2 rounded-xl border" rows={2} placeholder="Street, City, State, ZIP" />
          </div>
          <div>
            <label className="text-sm">Notes (customizations, deadlines, etc.)</label>
            <textarea value={notes} onChange={(e)=>setNotes(e.target.value)} className="mt-1 w-full px-4 py-2 rounded-xl border" rows={3} placeholder="e.g., darker stain, needed by Nov 10" />
          </div>

          <div>
            <label className="text-sm">Order preview</label>
            <textarea readOnly className="mt-1 w-full px-4 py-2 rounded-xl border font-mono text-xs text-zinc-700" rows={6} value={orderText} />
            <div className="mt-2 flex flex-wrap gap-2">
              <button onClick={async ()=>{ await navigator.clipboard.writeText(orderText); setCopied(true); setTimeout(()=>setCopied(false), 1500); }} className="px-4 py-2 rounded-xl border">{copied ? "Copied!" : "Copy order text"}</button>
              <a href={smsLink(orderText)} className="px-4 py-2 rounded-2xl bg-black text-white">Text to {CONFIG.phoneHuman}</a>
              <a href={CONFIG.facebookUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-2xl border">Message on Facebook</a>
            </div>
            <p className="mt-2 text-xs text-zinc-500">After sending, we'll reply with a payment link or invoice.</p>
          </div>
        </div>
        <div className="p-5 border-t flex justify-end">
          <button onClick={onClose} className="px-5 py-2.5 rounded-2xl border">Close</button>
        </div>
      </div>
    </div>
  );
}

function CustomOrders() {
  return (
    <section id="custom" className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-black tracking-tight">Custom Orders</h2>
      <p className="mt-2 text-zinc-600 max-w-2xl">
        Have an idea? From unique shelves and boxes to themed lanterns and signage, we build to your specs.
        Share a sketch or inspiration photo and your preferred wood & finish.
      </p>
      <div className="mt-5 grid md:grid-cols-3 gap-4">
        {[
          { title: "Choose your wood", body: "Walnut, oak, maple, pine, cedar, and more." },
          { title: "Pick your finish", body: "Natural oil, stain, paint, or torched accents." },
          { title: "Size & timeline", body: "We’ll confirm dimensions, price, and lead time." },
        ].map((b) => (
          <div key={b.title} className="rounded-2xl border p-4 bg-white">
            <h4 className="font-semibold">{b.title}</h4>
            <p className="text-sm text-zinc-600 mt-1">{b.body}</p>
          </div>
        ))}
      </div>
      <a href="#contact" className="mt-6 inline-block px-5 py-3 rounded-2xl bg-black text-white">Request a quote</a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-zinc-50 border-y">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">About {CONFIG.businessName}</h2>
          <p className="mt-2 text-zinc-700">
            We’re a small woodworking shop in {CONFIG.location}, crafting practical pieces and gifts with an eye for detail. 
            Every item is hand-finished and checked for quality before it leaves the shop.
          </p>
          <ul className="mt-4 text-sm text-zinc-700 list-disc pl-5 space-y-1">
            <li>Local pickup by appointment</li>
            <li>Custom builds welcome</li>
            <li>Bulk & corporate orders available</li>
          </ul>
        </div>
        <div className="aspect-[4/3] rounded-3xl border bg-white p-6">
          <div className="h-full w-full rounded-2xl border-dashed border-2 flex items-center justify-center text-zinc-400">
            Add a shop photo later
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-black tracking-tight">Contact</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border p-5 bg-white">
          <h3 className="font-semibold">Message or call</h3>
          <p className="text-sm text-zinc-600 mt-1">We’re quick to respond during business hours.</p>
          <div className="mt-4 flex flex-col gap-2">
            <a href={smsLink("Hello! I'm interested in a project.")} className="px-4 py-2 rounded-xl border inline-block w-max">Text {CONFIG.phoneHuman}</a>
            <a href={CONFIG.facebookUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border inline-block w-max">Message on Facebook</a>
          </div>
        </div>
        <div className="rounded-2xl border p-5 bg-white">
          <h3 className="font-semibold">Frequently asked</h3>
          <ul className="mt-2 text-sm text-zinc-700 space-y-2">
            <li><strong>Do you ship?</strong> Yes, US shipping available. Local pickup too.</li>
            <li><strong>Lead time?</strong> Most items ship in 5–10 business days unless noted otherwise.</li>
            <li><strong>Custom requests?</strong> Absolutely—send your idea and we’ll price it.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-semibold">{CONFIG.businessName}</p>
          <p className="text-sm text-zinc-600">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <div className="flex items-center gap-4">
          <a href={CONFIG.facebookUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-black">
            <IconFacebook className="h-4 w-4" /> facebook.com/iviewoodworks
          </a>
          <span className="text-zinc-300">|</span>
          <a href={smsLink("Hello! I have a question about your work.")} className="text-sm text-zinc-600 hover:text-black">Text {CONFIG.phoneHuman}</a>
        </div>
      </div>
    </footer>
  );
}

export default function Storefront() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  $1

  // SEO & analytics for iviewoodworks.com
  useEffect(() => {
    const title = `${CONFIG.businessName} | ${CONFIG.tagline}`;
    document.title = title;

    const ensure = (selector, create) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = create();
        document.head.appendChild(el);
      }
      return el;
    };

    // Canonical
    if (CONFIG.siteUrl) {
      const link = ensure("link[rel='canonical']", () => {
        const l = document.createElement("link");
        l.setAttribute("rel", "canonical");
        return l;
      });
      link.setAttribute("href", CONFIG.siteUrl);
    }

    // Description
    const metaDesc = ensure("meta[name='description']", () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      return m;
    });
    metaDesc.setAttribute(
      "content",
      "Handcrafted wood décor & gifts from Missouri. Custom orders welcome."
    );

    // Open Graph
    const setOg = (prop, val) => {
      const sel = `meta[property='${prop}']`;
      const el = ensure(sel, () => {
        const m = document.createElement("meta");
        m.setAttribute("property", prop);
        return m;
      });
      el.setAttribute("content", val);
    };
    setOg("og:title", title);
    setOg("og:site_name", CONFIG.businessName);
    if (CONFIG.siteUrl) setOg("og:url", CONFIG.siteUrl);
    setOg("og:type", "website");
    setOg("og:description", "Handcrafted wood décor & gifts from Missouri. Custom orders welcome.");
    setOg("og:locale", "en_US");

    // JSON-LD (LocalBusiness)
    const ld = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: CONFIG.businessName,
      url: CONFIG.siteUrl,
      telephone: CONFIG.phoneHuman,
      address: { addressRegion: "Missouri" },
      sameAs: [CONFIG.facebookUrl],
    };
    let script = document.querySelector("script[data-ivie-ld]");
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-ivie-ld", "");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ld);

    // Optional: GA4
    if (CONFIG.gaMeasurementId) {
      if (!document.querySelector("script[data-ivie-ga]")) {
        const s1 = document.createElement("script");
        s1.async = true;
        s1.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.gaMeasurementId}`;
        s1.setAttribute("data-ivie-ga", "");
        document.head.appendChild(s1);
        const s2 = document.createElement("script");
        s2.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${CONFIG.gaMeasurementId}');`;
        document.head.appendChild(s2);
      }
    }
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) return prev.map((p) => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const changeQty = (id, qty) => setCart((prev) => prev.map((p) => p.id === id ? { ...p, qty } : p));
  const removeFromCart = (id) => setCart((prev) => prev.filter((p) => p.id !== id));

  return (
    <div id="top" className="min-h-screen bg-white text-zinc-900">
      <Header onOpenCart={() => setCartOpen(true)} cartCount={cart.reduce((c, i)=>c+i.qty,0)} />
      <main>
        <Hero />
        <Shop products={products} onSelect={setSelected} onAdd={addToCart} />
        <CustomOrders />
        <About />
        <Contact />
      </main>
      <Footer />

      {/* Portals */}
      <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={addToCart} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onChangeQty={changeQty}
        onRemove={removeFromCart}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} items={cart} />
    </div>
  );
}
