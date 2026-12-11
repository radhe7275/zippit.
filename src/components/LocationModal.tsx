import { useEffect, useState } from 'react';
import { Check, LocateFixed, MapPin, Search, X } from 'lucide-react';
import { LOCATIONS, type DeliveryLocation } from '../data/catalog';

interface LocationModalProps {
  isOpen: boolean;
  currentLocation: DeliveryLocation;
  onSelectLocation: (loc: DeliveryLocation) => void;
  onClose: () => void;
}

export function LocationModal({
  isOpen,
  currentLocation,
  onSelectLocation,
  onClose,
}: LocationModalProps) {
  const [query, setQuery] = useState('');
  const [detecting, setDetecting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = LOCATIONS.filter((loc) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${loc.area} ${loc.city} ${loc.state} ${loc.pincode}`
      .toLowerCase()
      .includes(q);
  });

  const handleDetectLocation = () => {
    setDetecting(true);
    window.setTimeout(() => {
      // Pick fastest local hub deterministically
      const fastest = LOCATIONS.find((l) => l.id === 'ggn-cyber') ?? LOCATIONS[0];
      onSelectLocation(fastest);
      setDetecting(false);
      onClose();
    }, 450);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-[520px] w-full shadow-2xl border border-[#EAEAEA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#EFEFEF] flex items-center justify-between">
          <h2
            id="location-modal-title"
            className="font-display text-[18px] font-extrabold text-[#1C1C1C]"
          >
            Change Location
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location modal"
            className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#333333] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Detect + Search Bar row (exact Blinkit pattern) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={handleDetectLocation}
              disabled={detecting}
              className="h-11 px-4 rounded-xl bg-[#0D8A4E] hover:bg-[#0A7240] text-white font-display text-[13.5px] font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-60"
            >
              <LocateFixed className="w-4 h-4" />
              <span>{detecting ? 'Detecting...' : 'Detect my location'}</span>
            </button>

            <span className="hidden sm:inline text-[12px] font-bold text-[#9CA3AF]">OR</span>

            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#666666] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="location-search-input" className="sr-only">
                Search delivery locality or pincode
              </label>
              <input
                id="location-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search area, city, or pincode"
                className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#DCDCDC] bg-[#FAFAFA] text-[14px] focus:bg-white focus:border-[#0D8A4E] focus:outline-none"
              />
            </div>
          </div>

          {/* Serviceable Localities */}
          <div className="max-h-[300px] overflow-y-auto divide-y divide-[#F1F3F5] border border-[#EFEFEF] rounded-xl">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-[13.5px] text-[#666666]">
                No Zippit hubs matched &ldquo;{query}&rdquo;. Try Delhi, Bengaluru, Mumbai, or Pune.
              </div>
            ) : (
              filtered.map((loc) => {
                const isSelected = loc.id === currentLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      onSelectLocation(loc);
                      onClose();
                    }}
                    className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#F2FBF6]' : 'hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <MapPin
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isSelected ? 'text-[#0D8A4E]' : 'text-[#666666]'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-[14px] font-bold text-[#1C1C1C] truncate">
                          {loc.area}, {loc.city}
                        </div>
                        <div className="text-[12px] text-[#666666] tabular-nums">
                          {loc.state} · {loc.pincode} · {loc.etaMinutes} mins delivery
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#0D8A4E] shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
