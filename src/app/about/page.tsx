import { Clock, Mail, MapPin, Phone, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-950 p-8 text-white sm:p-10">
        <span className="text-xs font-bold tracking-wider text-cyan-300 uppercase">
          Бидний тухай
        </span>
        <h1 className="mt-2 text-3xl font-extrabold">{BRAND.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sky-100/85">
          {BRAND.description}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sky-900">
            <Truck className="h-5 w-5 text-cyan-600" />
            <h2 className="text-base font-extrabold">Хүргэлтийн нөхцөл</h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.deliveryPolicy}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.paymentPolicy}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sky-900">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-extrabold">Буцаалт & Баталгаа</h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.returnPolicy}
          </p>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-950">Хаяг & Холбоо барих</h2>
        <div className="mt-4 grid gap-4 text-xs text-slate-700 sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
            <span>{BRAND.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-sky-700" />
            <a href={`tel:${BRAND.phoneRaw}`} className="font-bold hover:text-sky-700">
              {BRAND.phone}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-sky-700" />
            <a href={`mailto:${BRAND.email}`} className="hover:text-sky-700">
              {BRAND.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-sky-700" />
            <span>{BRAND.workingHours}</span>
          </div>
        </div>
      </section>
    </main>
  );
}
