import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MapView from "./components/MapView";
import ProviderCard from "./components/ProviderCard";
import BookingModal from "./components/BookingModal";
import { fetchProviders } from "./services/api";

interface Provider {
  id: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  rating: number;
}

export default function App() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [filteredProviders, setFilteredProviders] = useState<Provider[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Load provider data
  useEffect(() => {
    fetchProviders().then(setProviders);
  }, []);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredProviders([]);
      setShowMap(false);
      return;
    }

    const filtered = providers.filter(
      (p) =>
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProviders(filtered);
    setShowMap(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 🔹 Animated gradient background layer */}
      <motion.div
        initial={{ backgroundPosition: "0% 50%" }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-200 via-white to-green-200 bg-[length:200%_200%]"
      ></motion.div>

      {/* Optional floating shapes */}
      <motion.div
        className="absolute w-64 h-64 bg-blue-300/20 rounded-full blur-3xl top-20 left-10 -z-10"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, 20, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-green-300/20 rounded-full blur-3xl bottom-10 right-10 -z-10"
        animate={{
          x: [0, -40, 20, 0],
          y: [0, -20, 40, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="p-4 bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-10"
      >
        <div className="max-w-5xl mx-auto text-center sm:text-left">
          <h1 className="text-3xl font-bold text-blue-700 tracking-tight">
            LocalConnect
          </h1>
          <p className="text-sm text-gray-600">
            Find verified local service providers near you with ease
          </p>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-5xl mx-auto flex-1 p-4 flex flex-col gap-8"
      >
        {/* Search Section */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white/70 backdrop-blur-md p-4 rounded-2xl shadow-md"
        >
          <input
            type="text"
            placeholder="What type of work are you looking for? (e.g., plumber, gardener)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-[70%] border border-gray-300 rounded-xl px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 shadow-md transition transform hover:scale-105"
          >
            Search
          </button>
        </motion.div>

        {/* Results Section */}
        <div>
          {searchQuery && (
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg font-semibold text-gray-700 mb-3"
            >
              {filteredProviders.length
                ? `Showing results for “${searchQuery}”`
                : `No workers found for “${searchQuery}”`}
            </motion.h2>
          )}

          <motion.div layout className="grid md:grid-cols-2 gap-5">
            <AnimatePresence>
              {(filteredProviders.length ? filteredProviders : providers).map(
                (p) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ProviderCard
                      provider={p}
                      onSelect={() => {
                        setSelectedProvider(p);
                        setModalOpen(true);
                      }}
                    />
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Centered Map Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-6"
        >
          <button
            onClick={() => setShowMap(!showMap)}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-2 rounded-full shadow-lg hover:shadow-xl transform transition hover:scale-105"
          >
            {showMap ? "Hide Map" : "Show Map"}
          </button>
        </motion.div>

        {/* Map Section */}
        <AnimatePresence>
          {showMap && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="h-[60vh] rounded-2xl overflow-hidden shadow-xl mt-6 border border-gray-200"
            >
              <MapView
                providers={
                  filteredProviders.length ? filteredProviders : providers
                }
                focusOnProviders={filteredProviders.length > 0}
                activeCategory={searchQuery}
                onProviderSelect={(provider) => {
                  setSelectedProvider(provider);
                  setModalOpen(true);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Booking Modal */}
        <BookingModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          providerName={selectedProvider?.name || ""}
        />
      </motion.main>
    </div>
  );
}
