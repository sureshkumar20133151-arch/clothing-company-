import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, RefreshCw, HeartHandshake } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1A0B0E] text-stone-300 border-t border-[#2E151A] mt-auto">
      {/* Trust & Craftsmanship Bar */}
      <div className="border-b border-white/10 py-8 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <HeartHandshake className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5 stroke-[1.6]" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-white uppercase">Direct Weaver Heritage</p>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Ethically sourced from masterloom clusters in Kanchipuram, Salem &amp; Chettinad
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5 stroke-[1.6]" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-white uppercase">100% Authentic &amp; GST Ready</p>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Silk Mark &amp; Handloom certified with tax-compliant B2C invoicing
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Truck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5 stroke-[1.6]" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-white uppercase">Insured Pan-India Dispatch</p>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Complimentary shipping above ₹1,499 with 3–5 business day delivery
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <RefreshCw className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5 stroke-[1.6]" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-white uppercase">7-Day Easy Exchange</p>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Hassle-free doorstep size swaps and transparent return support
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex gap-0.5 items-end">
                <div className="w-2 h-3.5 bg-[#e57a22] -skew-y-12 rounded-[1px]" />
                <div className="w-2 h-5 bg-[#f39c12] -skew-y-12 rounded-[1px]" />
                <div className="w-2 h-3.5 bg-[#e57a22] -skew-y-12 rounded-[1px]" />
              </div>
              <div>
                <span className="text-xl font-serif font-bold text-white tracking-wider">
                  NAACHIYARS<sup className="text-[9px] text-stone-400 ml-0.5">®</sup>
                </span>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] -mt-0.5">
                  Silk • Textiles • Readymade
                </p>
              </div>
            </div>
            <p className="text-xs text-stone-400 mt-4 leading-relaxed max-w-sm">
              Celebrating South India&apos;s timeless textile legacy. From heirloom Kanchipuram silks to breathable Chettinad cottons and ceremonial men&apos;s dhotis, every weave is crafted with precision and pride.
            </p>
            <p className="text-[11px] text-[#D4AF37]/90 font-medium mt-4 tracking-wide">
              GSTIN: 33AAAAA0000A1Z5 • Tamil Nadu, India
            </p>
          </div>

          {/* Collections */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link href="/shop?category=bengal-salem-cotton-sarees" className="hover:text-[#D4AF37] transition">
                  Kanchipuram &amp; Soft Silk Sarees
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bengal-salem-cotton-sarees" className="hover:text-[#D4AF37] transition">
                  Salem &amp; Chettinad Cotton Sarees
                </Link>
              </li>
              <li>
                <Link href="/shop?category=womens-handloom-kurtas" className="hover:text-[#D4AF37] transition">
                  Women&apos;s Cotton Collective
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=WOMEN" className="hover:text-[#D4AF37] transition">
                  Unstitched Salwar Suits
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=MEN" className="hover:text-[#D4AF37] transition">
                  Men&apos;s Wedding Dhotis &amp; Shirts
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link href="/account" className="hover:text-[#D4AF37] transition">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#D4AF37] transition">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#D4AF37] transition">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#D4AF37] transition">
                  Silk &amp; Cotton Care
                </Link>
              </li>
              <li>
                <a href="mailto:care@naachiyars.in" className="hover:text-[#D4AF37] transition">
                  care@naachiyars.in
                </a>
              </li>
            </ul>
          </div>

          {/* Payments & Security */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white mb-4">
              Secure Shopping
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed mb-4">
              Prepaid orders processed via 256-bit encrypted Razorpay checkout supporting UPI, Cards, and NetBanking.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] tracking-wider uppercase px-2.5 py-1 bg-white/5 border border-white/10 rounded text-stone-300">
                UPI / GPay
              </span>
              <span className="text-[10px] tracking-wider uppercase px-2.5 py-1 bg-white/5 border border-white/10 rounded text-stone-300">
                Visa / Mastercard
              </span>
              <span className="text-[10px] tracking-wider uppercase px-2.5 py-1 bg-white/5 border border-white/10 rounded text-stone-300">
                Razorpay Secured
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} NAACHIYARS® Silk &amp; Textiles. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/" className="hover:text-stone-300 transition">Terms of Service</Link>
            <Link href="/" className="hover:text-stone-300 transition">Privacy Policy</Link>
            <Link href="/" className="hover:text-stone-300 transition">GST Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
