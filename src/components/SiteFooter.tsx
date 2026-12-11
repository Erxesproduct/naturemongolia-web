import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-10 w-10 rounded-xl border border-slate-800 object-cover"
            />
            <div>
              <div className="text-base font-extrabold text-white">{BRAND.name}</div>
              <div className="text-xs text-cyan-400">{BRAND.domain}</div>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            {BRAND.description}
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs font-semibold">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 px-3 py-1.5 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
            >
              Facebook
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 px-3 py-1.5 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
            >
              Instagram
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Холбоо барих</h3>
          <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              <span>{BRAND.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-white">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{BRAND.workingHours}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Хүргэлт & Буцаалт</h3>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            {BRAND.deliveryPolicy}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-cyan-400">
            <Link href="/products" className="hover:underline">
              Бүтээгдэхүүн үзэх
            </Link>
            <Link href="/about" className="hover:underline">
              Хүргэлт ба баталгаа
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-[11px] text-slate-500 sm:px-6">
          <span>© 2026 {BRAND.name}. Бүх эрх хуулиар хамгаалагдсан.</span>
          <span>erxes 3.0 · QPay · eBarimt дэмжинэ</span>
        </div>
      </div>
    </footer>
  );
}
