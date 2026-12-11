'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Droplets, ShieldCheck, Sparkles, Truck, Wrench } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';

export default function HomePage() {
  const { addToCart, setSelectedProduct } = useStore();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const discountedProducts = PRODUCTS.filter(
    (p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt,
  );
  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryId === activeCategory);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              <Droplets className="h-3.5 w-3.5" />
              Nature & Siemens албан ёсны дистрибьютор
            </span>
            <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              Таны гэр бүлийн эрүүл мэндэд зориулсан{' '}
              <span className="text-cyan-300">цэвэр усны шийдэл</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sky-100/80 sm:text-base">
              {BRAND.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-extrabold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <span>Бүх бүтээгдэхүүн үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?category=replacement-filters"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Запас шүүлтүүр захиалах
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {PRODUCTS.slice(0, 4).map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => setSelectedProduct(product)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-3 text-left backdrop-blur-xs transition-all hover:border-cyan-300/60 hover:bg-white/15"
              >
                <div className="aspect-square overflow-hidden rounded-xl bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="mt-2.5 line-clamp-1 text-xs font-bold text-white">
                  {product.name}
                </div>
                <div className="mt-0.5 text-xs font-extrabold text-cyan-300">
                  {product.priceMnt.toLocaleString('en-US')}₮
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {[
            {
              icon: Truck,
              title: '24–48 цагийн хүргэлт',
              desc: 'Төхөөрөмж болон 2+ ш шүүлтүүрт УБ дотор үнэгүй',
            },
            {
              icon: ShieldCheck,
              title: 'Оригинал баталгаа',
              desc: 'Nature болон Siemens албан ёсны бүтээгдэхүүн',
            },
            {
              icon: Wrench,
              title: 'Суурилуулалт & засвар',
              desc: 'Мэргэжлийн инженерийн дуудлагын үйлчилгээ',
            },
            {
              icon: Sparkles,
              title: 'QPay & eBarimt',
              desc: 'Шууд төлбөр болон НӨАТ-ын цахим баримт',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 rounded-xl p-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">{item.title}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Discounted showcase */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-rose-600 uppercase">
              Онцгой хямдрал
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950">
              Хямдралтай ус цэвэршүүлэгч & ус халаагч
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold text-sky-700 hover:text-sky-900"
          >
            Бүгдийг харах →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {discountedProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Full catalog by category */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-sky-700 uppercase">
              Бүрэн каталог
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950">
              Ангиллаар сонгох ({filteredProducts.length})
            </h2>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-sky-950 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-400'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Official Brands */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {BRAND.brands.map((brand) => (
            <div
              key={brand.name}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="h-16 w-16 shrink-0 rounded-xl border border-slate-100 object-contain p-1"
              />
              <div>
                <h3 className="text-base font-extrabold text-slate-950">{brand.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{brand.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
