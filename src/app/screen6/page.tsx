"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ListingCard from "@/components/ListingCard";
import {
  farmers,
  getFarmerById,
  getListingsByFarmer,
  getReviewsByFarmer,
} from "@/data/mock";

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="text-amber-500">
      {"★".repeat(full)}
      <span className="text-gray-300">{"★".repeat(5 - full)}</span>
    </span>
  );
}

function Screen6Inner() {
  const params = useSearchParams();
  const id = params.get("id") ?? farmers[0].id;
  const farmer = getFarmerById(id) ?? farmers[0];
  const farmerListings = getListingsByFarmer(farmer.id);
  const farmerReviews = getReviewsByFarmer(farmer.id);

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4">
          <Link href="/screen3" className="text-xl leading-none text-gray-600">
            ←
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Ֆերմերի պրոֆիլ</h1>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-4 py-6">
        <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
            👨‍🌾
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{farmer.name}</h2>
            <div className="mt-1 text-sm text-gray-500">
              📍 {farmer.region} մարզ
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <Stars rating={farmer.rating} />
              <span className="font-semibold text-gray-900">
                {farmer.rating}
              </span>
              <span className="text-gray-500">
                · {farmer.reviewsCount} կարծիք
              </span>
            </div>
          </div>
        </div>

        <h3 className="mt-8 text-lg font-semibold text-gray-900">
          Ակտիվ հայտարարություններ ({farmerListings.length})
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {farmerListings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>

        <h3 className="mt-8 text-lg font-semibold text-gray-900">
          Գնորդների կարծիքները
        </h3>
        <div className="mt-3 space-y-3">
          {farmerReviews.length === 0 && (
            <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
              Դեռ կարծիքներ չկան:
            </div>
          )}
          {farmerReviews.map((r) => (
            <div
              key={r.id}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="font-semibold text-gray-900">{r.author}</div>
                <div className="text-xs text-gray-500">{r.date}</div>
              </div>
              <div className="mt-1">
                <Stars rating={r.rating} />
              </div>
              <p className="mt-2 text-sm text-gray-700">{r.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function Screen6() {
  return (
    <Suspense fallback={<div className="p-8 text-gray-500">Բեռնվում է...</div>}>
      <Screen6Inner />
    </Suspense>
  );
}
