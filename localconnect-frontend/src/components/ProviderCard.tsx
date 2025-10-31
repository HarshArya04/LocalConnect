// src/components/ProviderCard.tsx
import React from "react";

interface Provider {
  id: string;
  name: string;
  category: string;
  rating: number;
}

interface ProviderCardProps {
  provider: Provider;
  onSelect: (id: string) => void;
}

export default function ProviderCard({ provider, onSelect }: ProviderCardProps) {
  return (
    <div className="bg-white shadow-sm border rounded-lg p-4 hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {provider.name}
          </h3>
          <p className="text-sm text-gray-500 capitalize">
            {provider.category}
          </p>
        </div>
        <div className="text-yellow-500 font-semibold">⭐ {provider.rating}</div>
      </div>

      <div className="mt-3">
        <button
          onClick={() => onSelect(provider.id)}
          className="w-full bg-blue-600 text-white text-sm font-medium px-3 py-2 rounded hover:bg-blue-700 transition"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
