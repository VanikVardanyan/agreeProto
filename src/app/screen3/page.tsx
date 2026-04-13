"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { REGIONS, listings } from "@/data/mock";

export default function Screen3() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string>("Բոլոր մարզերը");

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const matchQ = l.title.toLowerCase().includes(query.toLowerCase());
      const matchR = region === "Բոլոր մարզերը" || l.region === region;
      return matchQ && matchR;
    });
  }, [query, region]);

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl leading-none text-gray-600">
              ←
            </Link>
            <h1 className="text-xl font-bold text-gray-900">
              🌾 Ֆերմերային շուկա
            </h1>
          </div>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              placeholder="Ապրանքի որոնում..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            />
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            >
              <option>Բոլոր մարզերը</option>
              {REGIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-6">
        <div className="mb-3 text-sm text-gray-500">
          Գտնվել է՝ {filtered.length}
        </div>
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500">
            Ոչինչ չի գտնվել: Փորձեք փոխել զտիչները:
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
