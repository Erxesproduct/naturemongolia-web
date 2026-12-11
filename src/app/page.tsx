import { BRAND } from '@/data/brand';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-extrabold text-slate-900">{BRAND.name}</h1>
      <p className="mt-2 text-slate-600">{BRAND.description}</p>
    </main>
  );
}
