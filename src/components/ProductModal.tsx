'use client';

import { useState } from 'react';
import { Check, ShoppingCart, X } from 'lucide-react';
import { getDiscountPercent, type Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!product) return null;

  const images = product.galleryUrls.length > 0 ? product.galleryUrls : [product.imageUrl];
  const currentImg = images[activeIndex] ?? product.imageUrl;
  const discountPct = getDiscountPercent(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm hover:bg-slate-100 hover:text-slate-900"
          aria-label="Хаах"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col bg-slate-50 p-6">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentImg}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border bg-white p-1 ${
                    idx === activeIndex ? 'border-sky-700 ring-2 ring-sky-200' : 'border-slate-200'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
              {product.brand}
            </span>
            <span className="font-mono text-[11px] text-slate-400">{product.sku}</span>
            {discountPct && (
              <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                -{discountPct}%
              </span>
            )}
          </div>

          <h2 className="mt-3 text-xl font-extrabold text-slate-950">{product.name}</h2>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-extrabold text-sky-900">
              {formatMNT(product.priceMnt)}
            </span>
            {product.originalPriceMnt && (
              <span className="text-sm text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-600">
            {product.shortDescription}
          </p>

          <ul className="mt-4 space-y-2">
            {product.specs.map((spec) => (
              <li key={spec} className="flex items-center gap-2 text-xs text-slate-700">
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sky-950 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-sky-700"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Сагсанд нэмэх</span>
          </button>
        </div>
      </div>
    </div>
  );
}
