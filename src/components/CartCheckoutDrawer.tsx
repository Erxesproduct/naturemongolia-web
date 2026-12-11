'use client';

import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ProductModal } from '@/components/ProductModal';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

export function CartCheckoutDrawer() {
  const {
    items,
    subtotalMnt,
    isCartOpen,
    closeCart,
    addToCart,
    updateQuantity,
    removeItem,
    selectedProduct,
    setSelectedProduct,
  } = useStore();

  return (
    <>
      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Миний сагс"
          onClick={closeCart}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-slate-900">Миний сагс</h2>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900">
                    Таны сагс хоосон байна
                  </h3>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    Nature болон Siemens брэндийн ус цэвэршүүлэгч, шүүлтүүр, ус халаагчаас сонгоорой.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-3 rounded-2xl border border-slate-200 p-3"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-16 w-16 shrink-0 rounded-xl bg-slate-50 object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="line-clamp-2 text-xs font-semibold text-slate-900">
                          {product.name}
                        </div>
                        <div className="mt-1 text-xs font-bold text-sky-800">
                          {formatMNT(product.priceMnt)}
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-slate-200">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, -1)}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                              aria-label="Тоо хасах"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, 1)}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                              aria-label="Тоо нэмэх"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            className="cursor-pointer text-slate-400 hover:text-rose-600"
                            aria-label="Устгах"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-slate-200 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Нийт дүн</span>
                  <span className="text-lg font-extrabold text-slate-900">
                    {formatMNT(subtotalMnt)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
