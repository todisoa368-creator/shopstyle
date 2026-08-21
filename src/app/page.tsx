"use client";

import { useState } from "react";

type Page = "shop" | "detail" | "cart" | "checkout" | "wishlist" | "orders" | "account";

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  color: string;
  emoji: string;
  badge?: string;
  rating: number;
  reviews: number;
  description: string;
  sizes?: string[];
  colors?: string[];
}

interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: string;
}

const products: Product[] = [
  { id: 1, name: "T-Shirt Classic", price: 25000, oldPrice: 35000, category: "Homme", color: "from-blue-500/20 to-blue-600/10", emoji: "👕", badge: "-30%", rating: 4.5, reviews: 128, description: "T-shirt en coton premium, coupe classique. Parfait pour un usage quotidien avec un confort optimal.", sizes: ["S", "M", "L", "XL"], colors: ["Blanc", "Noir", "Bleu"] },
  { id: 2, name: "Robe d'Été", price: 45000, category: "Femme", color: "from-pink-500/20 to-pink-600/10", emoji: "👗", rating: 4.8, reviews: 95, description: "Robe légère et élégante, idéale pour les journées chaudes.", sizes: ["XS", "S", "M", "L"], colors: ["Rose", "Bleu", "Blanc"] },
  { id: 3, name: "Sneakers Urban", price: 65000, oldPrice: 85000, category: "Chaussures", color: "from-green-500/20 to-green-600/10", emoji: "👟", badge: "-24%", rating: 4.3, reviews: 210, description: "Sneakers tendance avec semelle amortissante.", sizes: ["38", "39", "40", "41", "42", "43"] },
  { id: 4, name: "Sac à Main", price: 35000, category: "Accessoires", color: "from-amber-500/20 to-amber-600/10", emoji: "👜", rating: 4.6, reviews: 73, description: "Sac en cuir synthétique de qualité.", colors: ["Marron", "Noir", "Beige"] },
  { id: 5, name: "Jean Slim", price: 40000, category: "Homme", color: "from-indigo-500/20 to-indigo-600/10", emoji: "👖", rating: 4.4, reviews: 156, description: "Jean slim fit en denim stretch.", sizes: ["38", "40", "42", "44"], colors: ["Bleu foncé", "Bleu clair", "Noir"] },
  { id: 6, name: "Lunettes Soleil", price: 20000, oldPrice: 30000, category: "Accessoires", color: "from-orange-500/20 to-orange-600/10", emoji: "🕶️", badge: "-33%", rating: 4.2, reviews: 89, description: "Lunettes de soleil UV400.", colors: ["Noir", "Marron", "Doré"] },
  { id: 7, name: "Veste en Cuir", price: 120000, category: "Homme", color: "from-red-500/20 to-red-600/10", emoji: "🧥", rating: 4.9, reviews: 67, description: "Veste en cuir véritable, doublure intérieure.", sizes: ["M", "L", "XL"], colors: ["Noir", "Marron"] },
  { id: 8, name: "Robe de Soirée", price: 85000, category: "Femme", color: "from-purple-500/20 to-purple-600/10", emoji: "✨", rating: 4.7, reviews: 42, description: "Robe longue élégante pour occasions spéciales.", sizes: ["XS", "S", "M", "L"], colors: ["Noir", "Rouge", "Bleu nuit"] },
  { id: 9, name: "Basket Sport", price: 55000, category: "Chaussures", color: "from-teal-500/20 to-teal-600/10", emoji: "⚽", rating: 4.1, reviews: 184, description: "Chaussures de sport performantes.", sizes: ["39", "40", "41", "42", "43", "44"] },
  { id: 10, name: "Montre Élégante", price: 75000, oldPrice: 95000, category: "Accessoires", color: "from-yellow-500/20 to-yellow-600/10", emoji: "⌚", badge: "-21%", rating: 4.6, reviews: 103, description: "Montre analogique avec bracelet acier.", colors: ["Argent", "Or", "Noir"] },
  { id: 11, name: "Pull en Laine", price: 50000, category: "Homme", color: "from-violet-500/20 to-violet-600/10", emoji: "🧶", rating: 4.5, reviews: 78, description: "Pull en laine mérinos douce.", sizes: ["S", "M", "L", "XL"], colors: ["Gris", "Noir", "Bleu"] },
  { id: 12, name: "Escarpins", price: 42000, category: "Femme", color: "from-rose-500/20 to-rose-600/10", emoji: "👠", rating: 4.4, reviews: 61, description: "Escarpins élégants avec talon stable.", sizes: ["36", "37", "38", "39", "40"], colors: ["Noir", "Rouge", "Rose"] },
  { id: 13, name: "Chemise Oxford", price: 38000, category: "Homme", color: "from-sky-500/20 to-sky-600/10", emoji: "👔", rating: 4.3, reviews: 92, description: "Chemise classique en popeline.", sizes: ["S", "M", "L", "XL"], colors: ["Blanc", "Bleu", "Rose"] },
  { id: 14, name: "Short Jean", price: 28000, category: "Femme", color: "from-cyan-500/20 to-cyan-600/10", emoji: "🩳", rating: 4.2, reviews: 67, description: "Short en denim décontracté.", sizes: ["XS", "S", "M", "L"], colors: ["Bleu", "Blanc", "Noir"] },
  { id: 15, name: "Boots Cuir", price: 95000, oldPrice: 110000, category: "Chaussures", color: "from-stone-500/20 to-stone-600/10", emoji: "🥾", badge: "-14%", rating: 4.7, reviews: 54, description: "Boots en cuir véritable, semelle robuste.", sizes: ["40", "41", "42", "43", "44"], colors: ["Marron", "Noir"] },
  { id: 16, name: "Écharpe Soie", price: 18000, category: "Accessoires", color: "from-fuchsia-500/20 to-fuchsia-600/10", emoji: "🧣", rating: 4.5, reviews: 38, description: "Écharpe en soie naturelle.", colors: ["Rouge", "Bleu", "Doré"] },
];

const categories = ["Tous", "Homme", "Femme", "Chaussures", "Accessoires"];
const fmt = (n: number) => n.toLocaleString("fr-MG") + " Ar";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= rating ? "text-amber-400" : "text-zinc-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ShopStylePage() {
  const [page, setPage] = useState<Page>("shop");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selSize, setSelSize] = useState("");
  const [selColor, setSelColor] = useState("");
  const [qty, setQty] = useState(1);
  const [category, setCategory] = useState("Tous");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const isWished = (id: number) => wishlist.some((p) => p.id === id);

  const openDetail = (product: Product) => {
    setSelectedProduct(product);
    setSelSize(product.sizes?.[0] || "");
    setSelColor(product.colors?.[0] || "");
    setQty(1);
    setPage("detail");
  };

  const addToCart = (product: Product, size?: string, color?: string, count = 1) => {
    const s = size || "";
    const c = color || "";
    setCart((prev) => {
      const exists = prev.find((i) => i.product.id === product.id && (i.selectedSize || "") === s && (i.selectedColor || "") === c);
      if (exists) return prev.map((i) => i.product.id === product.id && (i.selectedSize || "") === s && (i.selectedColor || "") === c ? { ...i, quantity: i.quantity + count } : i);
      return [...prev, { product, quantity: count, selectedSize: s || undefined, selectedColor: c || undefined }];
    });
  };

  const toggleWish = (product: Product) => {
    setWishlist((prev) => prev.find((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]);
  };

  const removeFromCart = (idx: number) => setCart((prev) => prev.filter((_, i) => i !== idx));
  const updateQty = (idx: number, delta: number) => setCart((prev) => prev.map((item, i) => i === idx ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));

  const placeOrder = () => {
    const orderId = "#" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const orderDate = new Date().toLocaleDateString("fr-FR");
    const order: Order = { id: orderId, date: orderDate, items: [...cart], total: cartTotal, status: "En cours de préparation" };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setOrderPlaced(true);
    setPage("cart");
  };

  const filtered = products
    .filter((p) => category === "Tous" || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "price-asc" ? a.price - b.price : sortBy === "price-desc" ? b.price - a.price : sortBy === "rating" ? b.rating - a.rating : 0);

  const nav = (title: string, back?: () => void, backLabel = "← Retour") => (
    <div className="bg-white border-b border-zinc-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
      {back ? <button onClick={back} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium shrink-0">{backLabel}</button> : null}
      <h1 className="text-base font-bold text-zinc-900 flex-1 min-w-0 truncate">{title}</h1>
      <div className="flex items-center gap-1 shrink-0">
        <button onClick={() => setPage("wishlist")} className="relative p-2 text-zinc-500 hover:text-pink-500" title="Favoris">
          <svg className="w-5 h-5" fill={wishlist.length ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          {wishlist.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-pink-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">{wishlist.length}</span>}
        </button>
        <button onClick={() => setPage("cart")} className="relative p-2 text-zinc-500 hover:text-indigo-600" title="Panier">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
          {cartCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-indigo-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>}
        </button>
        <button onClick={() => setPage("account")} className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs hover:bg-indigo-200" title="Compte">TC</button>
      </div>
    </div>
  );

  // ============ DETAIL ============
  if (page === "detail" && selectedProduct) {
    const p = selectedProduct;
    return (
      <div className="min-h-screen bg-zinc-50">
        {nav(p.name, () => setPage("shop"), "← Boutique")}
        <div className="max-w-4xl mx-auto p-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className={`aspect-square rounded-3xl bg-gradient-to-br ${p.color} flex items-center justify-center`}>
              <span className="text-8xl">{p.emoji}</span>
            </div>
            <div className="flex flex-col">
              <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider mb-1">{p.category}</p>
              <h2 className="text-3xl font-bold text-zinc-900 mb-2">{p.name}</h2>
              <div className="flex items-center gap-3 mb-3"><Stars rating={p.rating} /><span className="text-sm text-zinc-500">{p.rating} ({p.reviews} avis)</span></div>
              <div className="flex items-center gap-3 mb-5"><span className="text-3xl font-bold text-indigo-600">{fmt(p.price)}</span>{p.oldPrice && <span className="text-lg text-zinc-400 line-through">{fmt(p.oldPrice)}</span>}</div>
              <p className="text-zinc-600 leading-relaxed mb-6">{p.description}</p>
              {p.sizes && p.sizes.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-zinc-700 mb-2">Taille : {selSize || "Choisir"}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.sizes.map((s) => (<button key={s} onClick={() => setSelSize(s)} className={`w-10 h-10 rounded-lg border text-sm font-medium transition-all ${selSize === s ? "border-indigo-600 bg-indigo-50 text-indigo-600 ring-2 ring-indigo-200" : "border-zinc-300 text-zinc-600 hover:border-zinc-500"}`}>{s}</button>))}
                  </div>
                </div>
              )}
              {p.colors && p.colors.length > 0 && (
                <div className="mb-5">
                  <p className="text-sm font-medium text-zinc-700 mb-2">Couleur : {selColor || "Choisir"}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.colors.map((c) => (<button key={c} onClick={() => setSelColor(c)} className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${selColor === c ? "border-indigo-600 bg-indigo-50 text-indigo-600 ring-2 ring-indigo-200" : "border-zinc-300 text-zinc-600 hover:border-zinc-500"}`}>{c}</button>))}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3 mb-6">
                <p className="text-sm font-medium text-zinc-700">Quantité</p>
                <div className="flex items-center border border-zinc-300 rounded-lg overflow-hidden">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 font-bold">−</button>
                  <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 font-bold">+</button>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => { addToCart(p, selSize || undefined, selColor || undefined, qty); setPage("cart"); }} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all active:scale-[0.98]">Ajouter au panier</button>
                <button onClick={() => toggleWish(p)} className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${isWished(p.id) ? "bg-pink-50 border-pink-300 text-pink-500" : "border-zinc-300 text-zinc-400 hover:text-pink-500 hover:border-pink-300"}`}>
                  <svg className="w-5 h-5" fill={isWished(p.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                </button>
              </div>
              <div className="mt-4 p-4 bg-green-50 rounded-xl flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span className="text-sm text-green-700">En stock — Livraison gratuite sous 48h</span>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-zinc-200 pt-8">
            <h3 className="font-bold text-zinc-900 mb-4">Vous aimerez aussi</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4).map((x) => (
                <div key={x.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer" onClick={() => openDetail(x)}>
                  <div className={`aspect-square bg-gradient-to-br ${x.color} flex items-center justify-center`}><span className="text-4xl">{x.emoji}</span></div>
                  <div className="p-3"><p className="font-semibold text-zinc-900 text-sm truncate">{x.name}</p><p className="text-indigo-600 font-bold text-sm">{fmt(x.price)}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============ CART ============
  if (page === "cart") {
    return (
      <div className="min-h-screen bg-zinc-50">
        {nav("Mon panier", () => setPage("shop"), "← Boutique")}
        <div className="max-w-2xl mx-auto p-6">
          {orderPlaced && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              <div className="flex-1"><p className="font-semibold text-green-800 text-sm">Commande confirmée !</p><p className="text-xs text-green-600">Merci pour votre achat.</p></div>
              <button onClick={() => setOrderPlaced(false)} className="text-green-600 hover:text-green-800 p-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
          )}
          {cart.length === 0 && !orderPlaced ? (
            <div className="text-center py-20">
              <span className="text-5xl block mb-4">🛒</span>
              <p className="text-zinc-400 mb-4">Votre panier est vide</p>
              <button onClick={() => setPage("shop")} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700">Voir les produits</button>
            </div>
          ) : cart.length > 0 ? (
            <>
              <div className="space-y-3 mb-6">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white rounded-2xl border border-zinc-200 p-3">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.product.color} flex items-center justify-center text-xl shrink-0 cursor-pointer`} onClick={() => openDetail(item.product)}>{item.product.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-zinc-900 text-sm truncate">{item.product.name}</h3>
                      <p className="text-xs text-zinc-500">{item.selectedSize && `T:${item.selectedSize}`}{item.selectedSize && item.selectedColor && " · "}{item.selectedColor && `C:${item.selectedColor}`}</p>
                      <p className="text-indigo-600 font-bold text-sm">{fmt(item.product.price)}</p>
                    </div>
                    <div className="flex items-center border border-zinc-300 rounded-lg overflow-hidden shrink-0">
                      <button onClick={() => updateQty(idx, -1)} className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 font-bold text-sm">−</button>
                      <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQty(idx, 1)} className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 font-bold text-sm">+</button>
                    </div>
                    <button onClick={() => removeFromCart(idx)} className="text-zinc-300 hover:text-red-500 p-1 shrink-0"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl border border-zinc-200 p-5">
                <div className="flex justify-between text-sm text-zinc-600 mb-2"><span>Sous-total ({cartCount} article{cartCount > 1 ? "s" : ""})</span><span>{fmt(cartTotal)}</span></div>
                <div className="flex justify-between text-sm text-zinc-600 mb-2"><span>Livraison</span><span className="text-green-600 font-medium">Gratuite</span></div>
                <div className="border-t border-zinc-200 pt-3 mt-3 flex justify-between font-bold text-lg text-zinc-900 mb-4"><span>Total</span><span>{fmt(cartTotal)}</span></div>
                <button onClick={() => setPage("checkout")} className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 active:scale-[0.98]">Procéder au paiement</button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    );
  }

  // ============ CHECKOUT ============
  if (page === "checkout") {
    return (
      <div className="min-h-screen bg-zinc-50">
        {nav("Paiement", () => setPage("cart"), "← Panier")}
        <div className="max-w-xl mx-auto p-6">
          <form onSubmit={(e) => { e.preventDefault(); placeOrder(); }} className="space-y-4">
            <div className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-3">
              <h2 className="font-bold text-zinc-900 text-sm">Informations personnelles</h2>
              <div className="grid grid-cols-2 gap-3">
                <input type="text" required placeholder="Prénom" className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <input type="text" required placeholder="Nom" className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <input type="email" required placeholder="Email" className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input type="tel" required placeholder="Téléphone" className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-3">
              <h2 className="font-bold text-zinc-900 text-sm">Adresse de livraison</h2>
              <input type="text" required placeholder="Adresse" className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" required placeholder="Ville" className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <input type="text" required placeholder="Code postal" className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-3">
              <h2 className="font-bold text-zinc-900 text-sm">Paiement</h2>
              <input type="text" required placeholder="Numéro de carte" maxLength={19} className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" required placeholder="MM/AA" maxLength={5} className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <input type="text" required placeholder="CVV" maxLength={4} className="w-full px-3 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <div className="bg-zinc-100 rounded-2xl p-4">
              <div className="flex justify-between text-sm text-zinc-600 mb-1"><span>Sous-total</span><span>{fmt(cartTotal)}</span></div>
              <div className="flex justify-between text-sm text-zinc-600 mb-1"><span>Livraison</span><span className="text-green-600">Gratuite</span></div>
              <div className="border-t border-zinc-300 pt-2 mt-2 flex justify-between font-bold text-lg text-zinc-900"><span>Total</span><span>{fmt(cartTotal)}</span></div>
            </div>
            <button type="submit" className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:scale-[0.98]">Payer {fmt(cartTotal)}</button>
            <p className="text-center text-xs text-zinc-400">🔒 Paiement sécurisé</p>
          </form>
        </div>
      </div>
    );
  }

  // ============ WISHLIST ============
  if (page === "wishlist") {
    return (
      <div className="min-h-screen bg-zinc-50">
        {nav("Mes favoris", () => setPage("shop"), "← Boutique")}
        <div className="max-w-6xl mx-auto p-6">
          {wishlist.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl block mb-4">💝</span>
              <p className="text-zinc-400 mb-4">Aucun favori</p>
              <button onClick={() => setPage("shop")} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700">Découvrir</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {wishlist.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <div className={`aspect-square bg-gradient-to-br ${product.color} flex items-center justify-center cursor-pointer`} onClick={() => openDetail(product)}><span className="text-5xl">{product.emoji}</span></div>
                    <button onClick={() => toggleWish(product)} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center hover:bg-pink-200"><svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></button>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-zinc-900 text-sm truncate">{product.name}</h3>
                    <p className="text-indigo-600 font-bold text-sm mb-2">{fmt(product.price)}</p>
                    <button onClick={() => { addToCart(product); }} className="w-full py-2 bg-zinc-900 text-white text-sm font-semibold rounded-xl hover:bg-zinc-800 active:scale-[0.98]">Ajouter au panier</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============ ORDERS ============
  if (page === "orders") {
    return (
      <div className="min-h-screen bg-zinc-50">
        {nav("Mes commandes", () => setPage("account"), "← Compte")}
        <div className="max-w-3xl mx-auto p-6">
          {orders.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl block mb-4">📦</span>
              <p className="text-zinc-400 mb-4">Aucune commande</p>
              <button onClick={() => setPage("shop")} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700">Commencer vos achats</button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
                  <div className="px-5 py-3 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between">
                    <div><span className="font-bold text-zinc-900 text-sm">{order.id}</span><span className="text-xs text-zinc-500 ml-2">{order.date}</span></div>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">{order.status}</span>
                  </div>
                  <div className="p-5">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b border-zinc-100 last:border-0">
                        <span className="text-xl">{item.product.emoji}</span>
                        <span className="flex-1 text-sm text-zinc-700">{item.product.name} × {item.quantity}</span>
                        <span className="text-sm font-semibold text-zinc-900">{fmt(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                    <div className="border-t border-zinc-200 mt-3 pt-3 flex justify-between font-bold text-zinc-900"><span>Total</span><span>{fmt(order.total)}</span></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============ ACCOUNT ============
  if (page === "account") {
    return (
      <div className="min-h-screen bg-zinc-50">
        {nav("Mon compte", () => setPage("shop"), "← Boutique")}
        <div className="max-w-lg mx-auto p-6 space-y-4">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">👤</div>
            <h2 className="text-lg font-bold text-zinc-900">Client ShopStyle</h2>
            <p className="text-sm text-zinc-500">client@shopstyle.com</p>
          </div>
          <div className="bg-white rounded-2xl border border-zinc-200 divide-y divide-zinc-100">
            <button onClick={() => setPage("orders")} className="w-full flex items-center gap-3 p-4 hover:bg-zinc-50 transition-colors text-left">
              <span className="text-xl">📦</span><span className="flex-1 text-sm font-medium text-zinc-900">Mes commandes</span><span className="text-xs text-zinc-400">{orders.length}</span>
            </button>
            <button onClick={() => setPage("wishlist")} className="w-full flex items-center gap-3 p-4 hover:bg-zinc-50 transition-colors text-left">
              <span className="text-xl">❤️</span><span className="flex-1 text-sm font-medium text-zinc-900">Mes favoris</span><span className="text-xs text-zinc-400">{wishlist.length}</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 hover:bg-zinc-50 transition-colors text-left">
              <span className="text-xl">📍</span><span className="flex-1 text-sm font-medium text-zinc-900">Adresses de livraison</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 hover:bg-zinc-50 transition-colors text-left">
              <span className="text-xl">💳</span><span className="flex-1 text-sm font-medium text-zinc-900">Modes de paiement</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 hover:bg-zinc-50 transition-colors text-left">
              <span className="text-xl">⚙️</span><span className="flex-1 text-sm font-medium text-zinc-900">Paramètres</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============ SHOP (HOME) ============
  return (
    <div className="min-h-screen bg-zinc-50">
      {nav("🛍️ ShopStyle")}
      <div className="md:hidden px-4 pt-3">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input type="text" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
      </div>
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-10 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-3">Nouvelle Collection</h2>
          <p className="text-indigo-100 mb-6">Découvrez nos dernières tendances mode</p>
          <div className="flex justify-center gap-2 flex-wrap">
            <span className="px-3 py-1.5 bg-white/20 rounded-full text-xs font-medium">🚚 Livraison gratuite</span>
            <span className="px-3 py-1.5 bg-white/20 rounded-full text-xs font-medium">🔄 Retour 30 jours</span>
            <span className="px-3 py-1.5 bg-white/20 rounded-full text-xs font-medium">🔒 Paiement sécurisé</span>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-5 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${category === cat ? "bg-indigo-600 text-white" : "bg-white border border-zinc-200 text-zinc-600 hover:border-indigo-300"}`}>{cat}</button>
        ))}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="ml-auto px-3 py-1.5 border border-zinc-300 rounded-xl text-xs text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="featured">En vedette</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="rating">Meilleures notes</option>
        </select>
      </div>
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <p className="text-xs text-zinc-500 mb-4">{filtered.length} produit{filtered.length > 1 ? "s" : ""}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-shadow group">
              <div className={`relative aspect-square bg-gradient-to-br ${product.color} flex items-center justify-center cursor-pointer`} onClick={() => openDetail(product)}>
                <span className="text-4xl group-hover:scale-110 transition-transform">{product.emoji}</span>
                {product.badge && <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full">{product.badge}</span>}
                <button onClick={(e) => { e.stopPropagation(); toggleWish(product); }} className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${isWished(product.id) ? "bg-pink-100 text-pink-500" : "bg-white/80 text-zinc-400 hover:text-pink-500"}`}>
                  <svg className="w-3.5 h-3.5" fill={isWished(product.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                </button>
              </div>
              <div className="p-3">
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider mb-0.5">{product.category}</p>
                <h3 className="font-semibold text-zinc-900 text-sm truncate cursor-pointer hover:text-indigo-600" onClick={() => openDetail(product)}>{product.name}</h3>
                <Stars rating={product.rating} />
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="font-bold text-indigo-600 text-sm">{fmt(product.price)}</span>
                  {product.oldPrice && <span className="text-[11px] text-zinc-400 line-through">{fmt(product.oldPrice)}</span>}
                </div>
                <button onClick={() => addToCart(product)} className="w-full mt-2 py-1.5 bg-zinc-900 text-white text-xs font-semibold rounded-xl hover:bg-zinc-800 active:scale-[0.98]">Ajouter au panier</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
