'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Droplets,
  Filter,
  Flame,
  Megaphone,
  Percent,
  Phone,
  Sparkles,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

const CATEGORY_CARDS: Array<{
  id: Exclude<CategoryId, 'all' | 'service'>;
  icon: typeof Droplets;
}> = [
  { id: 'ro-systems', icon: Droplets },
  { id: 'faucet-portable', icon: Sparkles },
  { id: 'replacement-filters', icon: Filter },
  { id: 'water-heaters', icon: Flame },
];

export default function HomePage() {
  const { addToCart, setSelectedProduct } = useStore();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const catalogProducts = PRODUCTS.filter((p) => p.categoryId !== 'service');
  const discountedProducts = catalogProducts.filter(
    (p) => Boolean(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt),
  );
  const filteredCatalog =
    activeCategory === 'all'
      ? catalogProducts.slice(0, 8)
      : catalogProducts.filter((p) => p.categoryId === activeCategory);

  const heroProducts = [PRODUCTS[0], PRODUCTS[1]];

  return (
    <main className="pb-12">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-sky-950 to-slate-950 text-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
              <Droplets className="h-3.5 w-3.5" />
              Nature & Siemens албан ёсны дэлгүүр
            </span>

            <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Цэвэр ус —{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Эрүүл амьдралын үндэс
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-sky-100/80 sm:text-base">
              Шугамны RO, устөрөгчийн (Hydrogen) болон шүлтлэг ус цэвэршүүлэгч,
              Siemens шүүлтүүр, ус халаагчийг QPay болон eBarimt-тай шууд захиалаарай.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <span>Бүх бүтээгдэхүүн</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#discounted"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                <Percent className="h-4 w-4 text-rose-400" />
                <span>Онцгой хямдрал</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {heroProducts.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all hover:border-cyan-300/60 hover:bg-white/15"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] text-sky-200/80">
                    {item.brand}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className="my-3.5 flex aspect-square w-full cursor-pointer items-center justify-center rounded-2xl bg-white p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>

                <h2 className="line-clamp-1 text-xs font-bold text-white">
                  {item.name}
                </h2>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-base font-extrabold text-cyan-300">
                    {formatMNT(item.priceMnt)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="cursor-pointer rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
                  >
                    + Сагс
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Broadcast / Promo Announcement Bar */}
      <section className="mx-auto mt-8 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-950 via-sky-900 to-cyan-900 px-5 py-4 text-white shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold uppercase">
                  Мэдээлэл
                </span>
                <span className="text-sm font-extrabold">
                  Ус цэвэршүүлэгч болон ус халаагчууд 32% хүртэл хямдарлаа!
                </span>
              </div>
              <p className="mt-0.5 text-xs text-sky-200">
                Төхөөрөмж эсвэл 2+ ш запас шүүлтүүрт УБ хот дотор үнэгүй хүргэлт · Зөвлөгөө: {BRAND.phone}
              </p>
            </div>
          </div>

          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-sky-950 transition-colors hover:bg-cyan-300"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{BRAND.phone}</span>
          </a>
        </div>
      </section>

      {/* Category Shortcuts + Catalog Section (Placed FIRST before Discounted) */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-sky-700 uppercase">
              Бүтээгдэхүүний ангилал
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Ангиллаар сонгох
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:border-sky-700 hover:text-sky-700"
          >
            <span>Бүх бүтээгдэхүүн ({catalogProducts.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CATEGORY_CARDS.map(({ id, icon: Icon }) => {
            const cat = CATEGORIES.find((c) => c.id === id);
            if (!cat) return null;
            const count = catalogProducts.filter((p) => p.categoryId === id).length;
            const active = activeCategory === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveCategory(active ? 'all' : id)}
                className={`group flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-sky-900 bg-sky-950 text-white shadow-md'
                    : 'border-slate-200 bg-white hover:border-sky-400'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    active
                      ? 'bg-cyan-400 text-sky-950'
                      : 'bg-sky-50 text-sky-700 group-hover:bg-sky-700 group-hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{cat.name}</div>
                  <div
                    className={`mt-0.5 text-[11px] ${
                      active ? 'text-sky-200' : 'text-slate-500'
                    }`}
                  >
                    {count} бүтээгдэхүүн
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredCatalog.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            href={
              activeCategory === 'all'
                ? '/products'
                : `/products?category=${activeCategory}`
            }
            className="inline-flex items-center gap-2 rounded-xl bg-sky-950 px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-sky-800"
          >
            <span>Бүтээгдэхүүний хуудас руу орох</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Discounted Items Section (Swapped BELOW Catalog) */}
      <section
        id="discounted"
        className="mx-auto mt-16 max-w-[1440px] px-4 sm:px-6 lg:px-10"
      >
        <div className="rounded-3xl border border-rose-200/70 bg-gradient-to-br from-rose-50/90 via-white to-sky-50/70 p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                <Percent className="h-3 w-3" />
                Онцгой хямдрал
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                Хямдралтай ус цэвэршүүлэгч & ус халаагч
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
            >
              <span>Бүгдийг үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {discountedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
