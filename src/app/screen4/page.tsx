"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  getFarmerById,
  getListingById,
  listings,
} from "@/data/mock";

function Screen4Inner() {
  const params = useSearchParams();
  const id = params.get("id") ?? listings[0].id;
  const phoneOpen = params.get("phone") === "1";
  const listing = getListingById(id) ?? listings[0];
  const farmer = getFarmerById(listing.farmerId)!;

  const [showPhone, setShowPhone] = useState(phoneOpen);

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4">
          <Link href="/screen3" className="text-xl leading-none text-gray-600">
            ←
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Հայտարարություն</h1>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-4 py-6">
        <div className="flex h-72 items-center justify-center rounded-2xl bg-gradient-to-br from-green-50 to-yellow-50 text-[140px]">
          {listing.emoji}
        </div>

        <div className="mt-5 flex items-start justify-between gap-3">
          <h2 className="text-2xl font-bold text-gray-900">{listing.title}</h2>
          <div className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
            ակտիվ է ևս {listing.daysLeft} օր
          </div>
        </div>

        <div className="mt-3 text-3xl font-bold text-green-700">
          {listing.price}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-white p-3 shadow-sm">
            <div className="text-gray-500">Ծավալ</div>
            <div className="font-semibold text-gray-900">{listing.volume}</div>
          </div>
          <div className="rounded-lg bg-white p-3 shadow-sm">
            <div className="text-gray-500">Մարզ</div>
            <div className="font-semibold text-gray-900">
              📍 {listing.region}
            </div>
          </div>
        </div>

        <p className="mt-5 text-gray-700">{listing.description}</p>

        <Link
          href={`/screen6?id=${farmer.id}`}
          className="mt-5 flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-green-500"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-xl">
            👨‍🌾
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900">{farmer.name}</div>
            <div className="text-xs text-gray-500">
              ⭐ {farmer.rating} · {farmer.reviewsCount} կարծիք
            </div>
          </div>
          <div className="text-gray-400">→</div>
        </Link>

        <button
          onClick={() => setShowPhone(true)}
          className="mt-6 w-full rounded-xl bg-green-600 px-6 py-4 text-lg font-semibold text-white shadow-md transition hover:bg-green-700"
        >
          📞 Ցույց տալ հեռախոսահամարը
        </button>
        <p className="mt-2 text-center text-xs text-gray-500">
          Կապվեք վաճառողի հետ ուղղակիորեն
        </p>
      </section>

      {showPhone && <PhoneModal farmer={farmer} onClose={() => setShowPhone(false)} />}
    </main>
  );
}

function PhoneModal({
  farmer,
  onClose,
}: {
  farmer: { name: string; phone: string };
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="text-sm text-gray-500">Վաճառողի կոնտակտը</div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Փակել"
          >
            ✕
          </button>
        </div>

        <div className="mt-3 text-sm text-gray-700">{farmer.name}</div>

        <div
          className="mt-2 select-none rounded-lg bg-gray-100 px-4 py-5 text-center text-2xl font-bold tracking-wider text-gray-900"
          style={{
            WebkitUserSelect: "none",
            userSelect: "none",
            fontFamily: "monospace",
          }}
        >
          {farmer.phone}
        </div>
        <p className="mt-1 text-center text-[10px] text-gray-400">
          🛡 պաշտպանված է բոտերի կողմից պատճենումից
        </p>

        <div className="mt-5 space-y-2">
          <a
            href={`tel:${farmer.phone.replace(/\s/g, "")}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
          >
            📞 Զանգահարել
          </a>
          <a
            href={`https://wa.me/${farmer.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 px-4 py-3 font-semibold text-white hover:bg-green-600"
          >
            💬 Գրել WhatsApp-ում
          </a>
        </div>

        <p className="mt-4 text-center text-xs text-gray-500">
          Մանրամասները, վճարումը և առաքումը պայմանավորվեք ուղղակիորեն վաճառողի
          հետ:
        </p>
      </div>
    </div>
  );
}

export default function Screen4() {
  return (
    <Suspense fallback={<div className="p-8 text-gray-500">Բեռնվում է...</div>}>
      <Screen4Inner />
    </Suspense>
  );
}
