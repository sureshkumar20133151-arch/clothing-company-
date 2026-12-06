"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Feather,
  ChevronRight,
  ChevronLeft,
  Heart,
  ShoppingBag,
  Check,
  Copy,
} from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import { useWishlistStore } from "../store/useWishlistStore";
import { CATALOG_PRODUCTS } from "../data/catalog";
import { ProductDTO } from "@indigo/shared";

const CATEGORY_SHOWCASE = [
  {
    title: "Silk Sarees",
    subtitle: "Kanchipuram & Banarasi",
    img: "https://cdn.shopify.com/s/files/1/0851/9578/4511/files/saree9copy.jpg?v=1757064390",
    href: "/shop?category=bengal-salem-cotton-sarees",
  },
  {
    title: "Heritage Cottons",
    subtitle: "Salem & Chettinad Weaves",
    img: "https://cdn.shopify.com/s/files/1/0851/9578/4511/files/N2098694-B_2.jpg?v=1770728852",
    href: "/shop?category=bengal-salem-cotton-sarees",
  },
  {
    title: "Unstitched Suits",
    subtitle: "Pure Cotton & Tissue",
    img: "https://cdn.shopify.com/s/files/1/0851/9578/4511/files/N2225087-C_3.jpg?v=1756464217",
    href: "/shop?gender=WOMEN",
  },
  {
    title: "Festive Sarees",
    subtitle: "Rainbow & Zari Borders",
    img: "https://cdn.shopify.com/s/files/1/0851/9578/4511/files/N2152875-A_7.jpg?v=1762254887",
    href: "/shop?category=bengal-salem-cotton-sarees",
  },
  {
    title: "Men's Dhotis",
    subtitle: "Wedding Zari & Art Silk",
    img: "https://cdn.shopify.com/s/files/1/0851/9578/4511/files/N1939805-A.jpg?v=1742045506",
    href: "/shop?gender=MEN",
  },
];

const PRICE_EDITS = [
  {
    index: "01",
    label: "Under ₹999",
    desc: "Everyday Cotton & Essentials",
    href: "/shop?priceBracket=UNDER_1000",
  },
  {
    index: "02",
    label: "₹1,000 – ₹1,999",
    desc: "Handloom Kurtas & Shirts",
    href: "/shop?priceBracket=1000_2000",
  },
  {
    index: "03",
    label: "₹2,000 – ₹2,999",
    desc: "Chettinad & Soft Silk Sarees",
    href: "/shop?priceBracket=1000_2500",
  },
  {
    index: "04",
    label: "₹3,000 & Above",
    desc: "Bridal & Kanchipuram Heirlooms",
    href: "/shop?priceBracket=ABOVE_3000",
  },
];

export default function HomePage() {
  const [copiedCode, setCopiedCode] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mounted, setMounted] = useState(false);

  const { addItem, openDrawer } = useCartStore();
  const { items: wishlistItems, toggleWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("WELCOME10");
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  const handleQuickAdd = (p: ProductDTO) => {
    const variant = p.variants[0];
    addItem({
      variantId: variant ? variant.id : `${p.id}_v_default`,
      productId: p.id,
      productName: p.name,
      productSlug: p.slug,
      price: variant ? variant.price : 1499,
      mrp: variant ? variant.mrp : 1999,
      size: (variant ? variant.size : "M") as any,
      colorName: variant ? variant.colorName : "Artisanal",
      image: p.images[0]?.url || "",
      quantity: 1,
      maxStock: variant ? variant.stock : 10,
    });
    openDrawer();
  };

  const filteredFeatured = CATALOG_PRODUCTS.filter((p) => {
    if (activeTab === "sarees") {
      return p.category?.slug.includes("sarees") || p.name.toLowerCase().includes("saree");
    }
    if (activeTab === "men") return p.gender === "MEN";
    if (activeTab === "kurtas") {
      return (
        p.category?.slug.includes("kurtas") ||
        p.name.toLowerCase().includes("chudi") ||
        p.name.toLowerCase().includes("suit")
      );
    }
    return true;
  }).slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* ============================================================== */}
      {/* 1. EDITORIAL FULL-BLEED HERO CAROUSEL                           */}
      {/* ============================================================== */}
      <section className="relative w-full overflow-hidden bg-[#1A0B0E] h-[440px] sm:h-[520px] lg:h-[600px]">
        {/* Slide 1 */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === 0 ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <img
            src="https://naachiyars.in/cdn/shop/files/Nachiyars_banner.jpg?v=1788243948"
            alt="Style Made for You - Naachiyars Sarees"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/35 to-black/75 flex items-center justify-end px-6 sm:px-14 lg:px-24">
            <div className="max-w-lg text-right sm:text-left">
              <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#E8C56E] font-semibold mb-2">
                Heirloom Sarees • 2026 Edit
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#F5C451] font-semibold italic tracking-tight leading-[1.1] drop-shadow-sm">
                Style Made for You
              </h1>
              <p className="mt-3 text-sm sm:text-base lg:text-lg text-stone-100 font-normal leading-relaxed max-w-md">
                Explore authentic Kanchipuram &amp; Salem sarees woven with heritage and heart.
              </p>
              <div className="mt-6 sm:mt-8 flex items-center justify-end sm:justify-start gap-3">
                <Link
                  href="/shop?category=bengal-salem-cotton-sarees"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F5C451] text-stone-950 font-semibold text-xs tracking-[0.18em] uppercase px-7 py-3.5 transition duration-300 shadow-lg"
                >
                  <span>Shop Sarees</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === 1 ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <img
            src="https://naachiyars.in/cdn/shop/files/Nachiyars_banner1.jpg?v=1788243947"
            alt="The Art of Tradition - Naachiyars Silk"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent flex items-center justify-start px-6 sm:px-14 lg:px-24">
            <div className="max-w-lg text-left">
              <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#E8C56E] font-semibold mb-2">
                Bridal &amp; Festive Silk
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#F5C451] font-semibold italic tracking-tight leading-[1.1] drop-shadow-sm">
                The Art of Tradition
              </h2>
              <p className="mt-3 text-sm sm:text-base lg:text-lg text-stone-100 font-normal leading-relaxed max-w-md">
                Signature silk collections blending timeless South Indian craftsmanship, luxury, and comfort.
              </p>
              <div className="mt-6 sm:mt-8">
                <Link
                  href="/shop?category=bengal-salem-cotton-sarees"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F5C451] text-stone-950 font-semibold text-xs tracking-[0.18em] uppercase px-7 py-3.5 transition duration-300 shadow-lg"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Carousel Controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? 1 : 0))}
          className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-black/65 backdrop-blur-sm text-white items-center justify-center border border-white/15 transition"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 stroke-[1.6]" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? 1 : 0))}
          className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-black/65 backdrop-blur-sm text-white items-center justify-center border border-white/15 transition"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 stroke-[1.6]" />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? "w-8 bg-[#F5C451]" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. SHOP BY CATEGORY (CLEAN EDITORIAL PORTRAIT GRID)             */}
      {/* ============================================================== */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#780016] block mb-1.5">
              Curated Weaves
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-[0.15em] text-[#780016] hover:text-stone-900 inline-flex items-center gap-1.5 transition"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {CATEGORY_SHOWCASE.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden bg-stone-200 block shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={cat.img}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex flex-col justify-end p-4">
                <h3 className="font-serif text-base sm:text-lg font-semibold text-white leading-snug">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-stone-300 mt-0.5">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. SIGNATURE 2-COLUMN EDITORIAL SPLIT                           */}
      {/* ============================================================== */}
      <section className="pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column 1: Men's Wedding & Handloom */}
          <Link
            href="/shop?gender=MEN"
            className="group relative rounded-xl overflow-hidden aspect-[16/11] bg-[#1A0B0E] shadow-md block"
          >
            <img
              src="https://www.thescmsilk.in/media/weltpixel/owlcarouselslider/images/m/e/mens_web_banner_july_2026.jpg"
              alt="Men's Traditional Wedding Dhotis and Shirts"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-9 text-white">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E8C56E] mb-2">
                Ceremonial &amp; Everyday Cotton
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white leading-tight">
                Men&apos;s Wedding Dhotis &amp; Shirts
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 mt-2 line-clamp-2 max-w-md">
                Pure art silk zari border dhotis paired with breathable handloom cotton shirts.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5C451] group-hover:text-white transition">
                <span>Explore Men&apos;s Edit</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </div>
          </Link>

          {/* Column 2: Luxury Sarees */}
          <Link
            href="/shop?category=bengal-salem-cotton-sarees"
            className="group relative rounded-xl overflow-hidden aspect-[16/11] bg-[#2B060D] shadow-md block"
          >
            <img
              src="https://www.thescmsilk.in/media/weltpixel/owlcarouselslider/images/w/o/womens_web_banner_july_2026.jpg"
              alt="Luxury Silk and Temple Border Sarees"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-9 text-white">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E8C56E] mb-2">
                Sensational Trends • Luxury Weaves
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white leading-tight">
                Salem Temple Borders &amp; Royal Silk
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 mt-2 line-clamp-2 max-w-md">
                Traditional Korvai interlock weaves and delicate Jamdani motifs crafted for celebrations.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5C451] group-hover:text-white transition">
                <span>Explore Luxury Sarees</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. BEST SELLERS & TRENDING SHOWCASE                            */}
      {/* ============================================================== */}
      <section className="py-14 bg-white border-y border-stone-200/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-9 gap-4 border-b border-stone-200 pb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#780016] block mb-1">
                Most Loved Designs
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900">
                Best Sellers &amp; New Arrivals
              </h2>
            </div>

            {/* Clean Underline Tabs */}
            <div className="flex flex-wrap gap-6">
              {[
                { id: "all", label: "All Trending" },
                { id: "sarees", label: "Sarees" },
                { id: "men", label: "Men's Ethnic" },
                { id: "kurtas", label: "Kurtas & Suits" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-2 text-xs font-semibold uppercase tracking-[0.14em] border-b-2 transition ${
                    activeTab === tab.id
                      ? "border-[#780016] text-[#780016]"
                      : "border-transparent text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {filteredFeatured.map((product) => {
              const primaryVariant = product.variants[0];
              const primaryImg = product.images[0]?.url || "";
              const price = primaryVariant?.price || 1499;
              const mrp = primaryVariant?.mrp || Math.round(price * 1.3);
              const discountPercent = Math.round(((mrp - price) / mrp) * 100);
              const isWishlisted = mounted && isInWishlist(product.id);

              return (
                <div key={product.id} className="group flex flex-col">
                  {/* Portrait Image Frame */}
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-stone-100 border border-stone-200/70">
                    <Link href={`/product/${product.slug}`} className="block w-full h-full">
                      <img
                        src={primaryImg}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    </Link>

                    {/* Subtle Discount Tag */}
                    {discountPercent > 0 && (
                      <span className="absolute top-2.5 left-2.5 bg-[#780016] text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm shadow-sm">
                        {discountPercent}% OFF
                      </span>
                    )}

                    {/* Wishlist Toggle */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-700 flex items-center justify-center shadow-sm transition"
                    >
                      <Heart
                        className={`w-4 h-4 transition ${
                          isWishlisted ? "fill-[#780016] text-[#780016]" : "stroke-[1.7]"
                        }`}
                      />
                    </button>

                    {/* Quick Add Overlay (Visible on hover on desktop, clean button on bottom) */}
                    <div className="absolute inset-x-2.5 bottom-2.5 sm:opacity-0 sm:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <button
                        onClick={() => handleQuickAdd(product)}
                        className="w-full bg-white/95 hover:bg-[#780016] text-stone-900 hover:text-white backdrop-blur-sm text-[11px] font-semibold uppercase tracking-[0.12em] py-2.5 rounded shadow-md flex items-center justify-center gap-1.5 transition"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="pt-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-medium text-stone-500 uppercase tracking-[0.14em] block">
                        {product.category?.name || "Handloom Heritage"}
                      </span>
                      <Link
                        href={`/product/${product.slug}`}
                        className="font-serif font-medium text-stone-900 hover:text-[#780016] text-sm sm:text-[15px] mt-1 line-clamp-2 block transition leading-snug"
                      >
                        {product.name}
                      </Link>
                    </div>

                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-sm sm:text-base font-semibold text-stone-900">
                        ₹{price.toLocaleString("en-IN")}
                      </span>
                      {mrp > price && (
                        <span className="text-xs text-stone-400 line-through">
                          ₹{mrp.toLocaleString("en-IN")}
                        </span>
                      )}
                      <span className="text-[10px] text-emerald-700 font-medium ml-auto hidden sm:inline">
                        Incl. GST
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 border border-[#780016] text-[#780016] hover:bg-[#780016] hover:text-white text-xs font-semibold tracking-[0.18em] uppercase px-9 py-3.5 rounded-sm transition duration-300"
            >
              <span>View Complete Catalog ({CATALOG_PRODUCTS.length} Designs)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. SHOP BY PRICE EDIT (ARCHITECTURAL CARDS, NO EMOJIS)         */}
      {/* ============================================================== */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-9">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#780016] block mb-1.5">
            Curated by Budget
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900">
            Shop by Price Range
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PRICE_EDITS.map((tier) => (
            <Link
              key={tier.index}
              href={tier.href}
              className="group p-6 rounded-lg bg-white border border-stone-200 hover:border-[#780016] transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-serif italic text-[#780016] font-semibold">
                  {tier.index}
                </span>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#780016] group-hover:translate-x-1 transition" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-serif font-semibold text-stone-900 group-hover:text-[#780016] transition">
                  {tier.label}
                </h3>
                <p className="text-xs text-stone-500 mt-1">{tier.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. NEWSLETTER & FIRST-ORDER PRIVILEGE                          */}
      {/* ============================================================== */}
      <section className="py-14 bg-[#4A0813] text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E8C56E] block mb-2">
            The Naachiyars Privilege
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-semibold tracking-tight">
            Enjoy Flat 10% Off Your First Order
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-3 max-w-xl mx-auto leading-relaxed">
            Receive early access to new Kanchipuram loom drops and seasonal handloom edits. Apply code{" "}
            <button
              onClick={handleCopy}
              type="button"
              className="inline-flex items-center gap-1 font-mono font-semibold text-[#F5C451] bg-black/30 hover:bg-black/50 px-2 py-0.5 rounded border border-[#E8C56E]/30 transition"
              title="Copy coupon code"
            >
              <span>WELCOME10</span>
              {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            </button>{" "}
            at checkout.
          </p>

          {subscribed ? (
            <div className="mt-7 bg-white/10 border border-[#E8C56E]/40 rounded-md p-4 max-w-md mx-auto text-[#F5C451] font-medium text-sm">
              Thank you for joining. Use code <span className="font-mono font-bold underline">WELCOME10</span> for 10% off.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-4 py-3 rounded-sm text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E8C56E] bg-white"
              />
              <button
                type="submit"
                className="bg-[#E8C56E] hover:bg-[#f0d285] text-stone-950 text-xs font-semibold tracking-[0.15em] uppercase px-7 py-3 rounded-sm transition shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. ARTISANAL COMMITMENT & PROMISE                              */}
      {/* ============================================================== */}
      <section className="py-12 bg-white border-t border-stone-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#FAF8F5] border border-stone-200 text-[#780016] flex items-center justify-center shrink-0">
              <Feather className="w-5 h-5 stroke-[1.6]" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-stone-900 text-base">Direct From Master Weavers</h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Partnering directly with heritage weaving clusters in Kanchipuram, Salem, and Chettinad with fair artisan wages.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#FAF8F5] border border-stone-200 text-[#780016] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 stroke-[1.6]" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-stone-900 text-base">Silk &amp; Handloom Certified</h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Verified natural dyes, pure mulberry &amp; soft silk weaves, and authentic wooden-loom craftsmanship.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#FAF8F5] border border-stone-200 text-[#780016] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 stroke-[1.6]" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-stone-900 text-base">Insured Pan-India Delivery</h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Complimentary shipping on orders above ₹1,499 with 7-day hassle-free exchange across India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
