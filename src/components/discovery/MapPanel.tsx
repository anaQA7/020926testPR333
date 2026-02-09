import { useEffect, useRef, useState } from "react";
import { Property } from "@/data/mockProperties";
import { Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapPanelProps {
  properties: Property[];
  hoveredPropertyId: string | null;
  onPropertyClick: (property: Property) => void;
}

export function MapPanel({
  properties,
  hoveredPropertyId,
  onPropertyClick,
}: MapPanelProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedPin, setSelectedPin] = useState<string | null>(null);

  // Calculate map center based on properties
  const center = {
    lat: properties.reduce((sum, p) => sum + p.coordinates.lat, 0) / properties.length,
    lng: properties.reduce((sum, p) => sum + p.coordinates.lng, 0) / properties.length,
  };

  // Simulate map zoom level for pin positioning
  const getPixelPosition = (property: Property) => {
    const scale = 800; // Arbitrary scale for demo purposes
    const x = ((property.coordinates.lng - center.lng) * scale) + 50;
    const y = ((center.lat - property.coordinates.lat) * scale) + 50;
    return { x: `${x}%`, y: `${y}%` };
  };

  return (
    <div
      className={`fixed top-[137px] bg-cream transition-all duration-300 ${
        isFullscreen
          ? "left-0 right-0 bottom-0 z-50"
          : "right-0 bottom-0 w-[45%] z-30"
      }`}
    >
      <div ref={mapRef} className="relative w-full h-full rounded-tl-2xl overflow-hidden shadow-2xl">
        {/* Map Background with Subtle Grid */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#E8F5E9] to-[#B2DFDB]">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Fullscreen Toggle */}
        <Button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="absolute top-4 right-4 z-40 bg-white hover:bg-white/90 text-[#222222] shadow-lg rounded-full w-12 h-12 p-0"
        >
          {isFullscreen ? (
            <Minimize2 className="w-5 h-5" />
          ) : (
            <Maximize2 className="w-5 h-5" />
          )}
        </Button>

        {/* Property Pins */}
        <div className="absolute inset-0 overflow-hidden">
          {properties.map((property, index) => {
            const position = getPixelPosition(property);
            const isHovered = hoveredPropertyId === property.id;
            const isSelected = selectedPin === property.id;

            return (
              <button
                key={property.id}
                onClick={() => {
                  setSelectedPin(property.id);
                  onPropertyClick(property);
                }}
                className={`absolute group transition-all duration-300 ${
                  isHovered || isSelected ? "z-30" : "z-20"
                }`}
                style={{
                  left: position.x,
                  top: position.y,
                  transform: "translate(-50%, -50%)",
                  animation: `pinDrop 0.6s ease-out ${index * 0.05}s backwards`,
                }}
              >
                {/* Pin with Price */}
                <div
                  className={`relative transition-all duration-300 ${
                    isHovered || isSelected
                      ? "scale-110"
                      : "scale-100"
                  }`}
                >
                  {/* Pin Shadow */}
                  <div
                    className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-black/20 rounded-full blur-sm transition-all duration-300 ${
                      isHovered || isSelected ? "opacity-40 scale-110" : "opacity-20"
                    }`}
                  />

                  {/* Pin Bubble */}
                  <div
                    className={`relative bg-white rounded-full shadow-lg border-2 transition-all duration-300 ${
                      isHovered || isSelected
                        ? "border-airbnb-coral bg-airbnb-coral text-white"
                        : "border-white"
                    }`}
                  >
                    <div className="px-4 py-2 font-mono font-semibold text-sm whitespace-nowrap">
                      ${property.pricePerNight}
                    </div>
                  </div>

                  {/* Animated Pulse Ring */}
                  {isHovered && (
                    <div className="absolute inset-0 rounded-full border-2 border-airbnb-coral animate-ping opacity-75" />
                  )}
                </div>

                {/* Hover Card */}
                {isHovered && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4 space-y-2">
                      <h4 className="font-display font-semibold text-sm text-[#222222] line-clamp-2">
                        {property.title}
                      </h4>
                      <p className="text-xs text-[#717171]">
                        {property.guests} guests · {property.bedrooms} bedrooms
                      </p>
                      <div className="flex items-baseline gap-1.5 pt-1">
                        <span className="font-mono font-semibold text-base text-[#222222]">
                          ${property.pricePerNight}
                        </span>
                        <span className="text-xs text-[#717171]">/ night</span>
                      </div>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Map Controls Legend */}
        <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-4 py-3 text-xs text-[#717171]">
          <p className="font-semibold text-[#222222] mb-1">
            {properties.length} properties in this area
          </p>
          <p>Hover over pins or cards to highlight</p>
        </div>
      </div>

      <style>{`
        @keyframes pinDrop {
          0% {
            transform: translate(-50%, -100%) scale(0);
            opacity: 0;
          }
          50% {
            transform: translate(-50%, -60%) scale(1.1);
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
