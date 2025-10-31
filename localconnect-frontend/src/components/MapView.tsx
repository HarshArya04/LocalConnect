import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { fetchProviders } from "../services/api";

// Leaflet marker icons
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

interface Provider {
  id: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  rating: number;
}

interface MapViewProps {
  providers?: Provider[]; 
  onProviderSelect?: (provider: Provider, allProviders: Provider[]) => void;
  focusOnProviders?: boolean;
  activeCategory?: string;
}

const DefaultIcon = L.icon({
  iconUrl: markerIcon as string,
  iconRetinaUrl: markerIcon2x as string,
  shadowUrl: markerShadow as string,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Helper to re-center the map
function RecenterMap({ position }: { position: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(position, 14);
  }, [position]);
  return null;
}

export default function MapView({
  providers: externalProviders,
  onProviderSelect,
  focusOnProviders = false,
  activeCategory = "",
}: MapViewProps) {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [userPosition, setUserPosition] = useState<[number, number]>([
    28.9465, 79.5236, // default Haldwani
  ]);

  // Fetch providers from API
  useEffect(() => {
    if (externalProviders && externalProviders.length > 0) {
      setProviders(externalProviders);
      setLoading(false);
    } else {
      fetchProviders()
        .then((data) => setProviders(data))
        .catch((err) => console.error("Error fetching providers:", err))
        .finally(() => setLoading(false));
    }
  }, [externalProviders]);

  // Geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          setUserPosition([pos.coords.latitude, pos.coords.longitude]),
        (err) => console.warn("Location access denied:", err)
      );
    }
  }, []);

  // Auto-set filter based on search query 
  useEffect(() => {
    if (activeCategory && activeCategory.trim() !== "") {
      setCategory(activeCategory.toLowerCase());
    }
  }, [activeCategory]);

  // Filter providers
  const filtered =
    category === "all"
      ? providers
      : providers.filter(
          (p) =>
            p.category.toLowerCase() === category ||
            p.category.toLowerCase().includes(category)
        );

  // Compute map focus position
  const focusPosition =
    focusOnProviders && filtered.length > 0
      ? ([
          filtered.reduce((sum, p) => sum + p.lat, 0) / filtered.length,
          filtered.reduce((sum, p) => sum + p.lng, 0) / filtered.length,
        ] as [number, number])
      : userPosition;

  if (loading) return <div className="p-4 text-gray-500">Loading map...</div>;

  return (
    <div className="h-full flex flex-col">
      {/* Category buttons */}
      <div className="p-2 flex gap-2 justify-center bg-white border-b shadow-sm">
        {["all", "plumber", "electrician", "gardener"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              category === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Map container */}
      <MapContainer center={focusPosition} zoom={14} className="flex-1 z-0">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap position={focusPosition} />

        {filtered.map((p) => (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            eventHandlers={{
              click: () => onProviderSelect && onProviderSelect(p, providers),
            }}
          >
            <Popup>
              <div className="text-sm">
                <strong>{p.name}</strong>
                <div className="text-xs text-gray-600 capitalize">
                  {p.category}
                </div>
                <div className="mt-1 text-yellow-600 font-semibold">
                  ⭐ {p.rating}
                </div>
                <button
                  onClick={() =>
                    onProviderSelect && onProviderSelect(p, providers)
                  }
                  className="mt-2 w-full text-center text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
