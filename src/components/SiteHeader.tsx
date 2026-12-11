'use client';

import Link from 'next/link';
import { Droplets, Phone, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

export function SiteHeader() {
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="bg-sky-950 text-sky-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6">
          <div className="flex items-center gap-2">
            <Droplets className="h-3.5 w-3.5 text-cyan-400" />
            <span>
              Төхөөрөмж болон 2+ ш запас шүүлтүүрт УБ хот дотор <strong>ҮНЭГҮЙ хүргэлт</strong>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-1 font-semibold text-white hover:text-cyan-300"
            >
              <Phone className="h-3 w-3" />
              {BRAND.phone}
            </a>
            <span className="hidden text-sky-300 sm:inline">{BRAND.workingHours}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            className="h-10 w-10 rounded-xl border border-slate-200 object-cover shadow-xs"
          />
          <div>
            <div className="text-base font-extrabold tracking-tight text-slate-950">
              {BRAND.name}
            </div>
            <div className="text-[11px] font-medium text-sky-700">
              {BRAND.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
          <Link href="/" className="transition-colors hover:text-sky-700">
            Нүүр
          </Link>
          <Link href="/products" className="transition-colors hover:text-sky-700">
            Бүтээгдэхүүн
          </Link>
          <Link
            href="/products?category=replacement-filters"
            className="transition-colors hover:text-sky-700"
          >
            Запас шүүлтүүр
          </Link>
          <Link href="/about" className="transition-colors hover:text-sky-700">
            Бидний тухай
          </Link>
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-950 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-800"
        >
          <ShoppingBag className="h-4 w-4 text-cyan-300" />
          <span>Сагс</span>
          {totalItems > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1.5 text-[11px] font-extrabold text-sky-950">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
