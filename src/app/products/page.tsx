'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';

function ProductsContent() {
  const searchParams = useSearchParams();
  const paramCategory = (searchParams.get('category') as CategoryId) || 'all';
  const validCategory: CategoryId = CATEGORIES.some((c) => c.id === paramCategory)
    ? paramCategory
    : 'all';

  const { addToCart, setSelectedProduct } = useStore();
  const [category, setCategory] = useState<CategoryId>(validCategory);
  const [brandFilter, setBrandFilter] = useState<'all' | 'Nature' | 'Siemens'>('all');
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setCategory(validCategory);
  }, [validCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.categoryId !== category) return false;
      if (brandFilter !== 'all' && p.brand !== brandFilter) return false;
      if (onlyDiscounted && !(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt)) {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, brandFilter, onlyDiscounted, query]);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">
            Бүх бүтээгдэхүүн
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Nature & Siemens ус цэвэршүүлэгч, запас шүүлтүүр, ус халаагч ({filtered.length})
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Бүтээгдэхүүн хайх..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs outline-none focus:border-sky-600"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.id !== 'service').map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                category === cat.id
                  ? 'bg-sky-950 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyDiscounted((v) => !v)}
            className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
              onlyDiscounted
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-slate-200 bg-white text-rose-600 hover:border-rose-400'
            }`}
          >
            Хямдралтай
          </button>

          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
            {(['all', 'Nature', 'Siemens'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrandFilter(b)}
                className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                  brandFilter === b
                    ? 'bg-sky-100 text-sky-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {b === 'all' ? 'Бүх брэнд' : b}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Хайлтад тохирох бүтээгдэхүүн олдсонгүй.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-[1440px] px-4 py-12 text-sm text-slate-500 sm:px-6 lg:px-10">
          Бүтээгдэхүүн ачаалж байна...
        </main>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
