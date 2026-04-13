import Link from "next/link";
import type { Listing } from "@/data/mock";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/screen4?id=${listing.id}`}
      className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex h-36 items-center justify-center bg-gradient-to-br from-green-50 to-yellow-50 text-6xl">
        {listing.emoji}
      </div>
      <div className="flex flex-1 flex-col p-3">
        <div className="font-semibold text-gray-900">{listing.title}</div>
        <div className="mt-1 text-lg font-bold text-green-700">
          {listing.price}
        </div>
        <div className="mt-1 text-xs text-gray-500">
          Ծավալ՝ {listing.volume}
        </div>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-gray-500">
          <span>📍 {listing.region}</span>
          <span>{listing.farmerName}</span>
        </div>
      </div>
    </Link>
  );
}
