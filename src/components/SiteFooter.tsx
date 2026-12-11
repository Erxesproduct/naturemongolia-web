import Link from 'next/link';
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  QrCode,
  Receipt,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-10">
        {/* Brand column */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-11 w-11 rounded-xl border border-slate-700 object-cover"
            />
            <div>
              <div className="text-base font-extrabold text-white">{BRAND.name}</div>
              <div className="text-xs text-cyan-400">{BRAND.tagline}</div>
            </div>
          </div>

          <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400">
            {BRAND.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
              <QrCode className="h-3.5 w-3.5 text-cyan-400" />
              QPay төлбөр
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
              <Receipt className="h-3.5 w-3.5 text-emerald-400" />
              eBarimt НӨАТ
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
              Nature & Siemens Оригинал
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
              <Truck className="h-3.5 w-3.5 text-amber-400" />
              УБ үнэгүй хүргэлт
            </span>
          </div>

          <div className="mt-5 flex items-center gap-2.5 text-xs font-semibold">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
            >
              Facebook
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Categories column */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Ангилал
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
            <li>
              <Link
                href="/products?category=ro-systems"
                className="transition-colors hover:text-white"
              >
                Шугамны RO & Hydrogen
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=faucet-portable"
                className="transition-colors hover:text-white"
              >
                Цорго & Зөөврийн шүүлтүүр
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=replacement-filters"
                className="transition-colors hover:text-white"
              >
                Запас шүүлтүүр
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=water-heaters"
                className="transition-colors hover:text-white"
              >
                Ус халаагч
              </Link>
            </li>
          </ul>
        </div>

        {/* Navigation column */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Цэс & Мэдээлэл
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Нүүр хуудас
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition-colors hover:text-white">
                Бүх бүтээгдэхүүн
              </Link>
            </li>
            <li>
              <Link href="/#discounted" className="transition-colors hover:text-white">
                Онцгой хямдрал
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-white">
                Бидний тухай & Хүргэлт
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact column */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Холбоо барих
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
            <li className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <a href={`tel:${BRAND.phoneRaw}`} className="font-semibold text-white hover:text-cyan-300">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span>{BRAND.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span>{BRAND.workingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-900">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-10">
          <span>© 2026 {BRAND.name} ({BRAND.domain}). Бүх эрх хуулиар хамгаалагдсан.</span>
          <span>Powered by erxes 3.0 e-Commerce · QPay · eBarimt</span>
        </div>
      </div>
    </footer>
  );
}
