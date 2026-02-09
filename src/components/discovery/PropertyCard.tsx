import { useState } from "react";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Property } from "@/data/mockProperties";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  property: Property;
  onHover: (propertyId: string | null) => void;
  onWishlistToggle: (propertyId: string) => void;
  onQuickView: (property: Property) => void;
}

export function PropertyCard({
  property,
  onHover,
  onWishlistToggle,
  onQuickView,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showPriceTooltip, setShowPriceTooltip] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWishlistToggle(property.id);
  };

  return (
    <div
      className="group cursor-pointer transition-all duration-400 ease-out"
      onMouseEnter={() => {
        onHover(property.id);
        setShowPriceTooltip(true);
      }}
      onMouseLeave={() => {
        onHover(null);
        setShowPriceTooltip(false);
      }}
      onClick={() => onQuickView(property)}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-400">
        {/* Image Carousel */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
          />

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-all duration-200 hover:scale-110"
          >
            <Heart
              className={`w-4.5 h-4.5 transition-all duration-300 ${
                property.isWishlisted
                  ? "fill-airbnb-coral stroke-airbnb-coral"
                  : "stroke-[#222222]"
              }`}
            />
          </button>

          {/* Image Navigation */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {property.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(idx);
                    }}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                      idx === currentImageIndex
                        ? "bg-white w-2 h-2"
                        : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Superhost Badge */}
          {property.host.isSuperhost && (
            <div className="absolute top-3 left-3 z-10">
              <Badge className="bg-white text-[#222222] text-xs font-semibold px-2.5 py-1 border-0">
                Superhost
              </Badge>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-4 space-y-2">
          {/* Location & Rating */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-semibold text-base text-[#222222] line-clamp-1">
                {property.title}
              </h3>
              <p className="text-sm text-[#717171] line-clamp-1 mt-0.5">
                {property.location}
              </p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="w-4 h-4 fill-[#222222] stroke-[#222222]" />
              <span className="text-sm font-semibold text-[#222222]">
                {property.rating}
              </span>
              <span className="text-sm text-[#717171]">
                ({property.reviewCount})
              </span>
            </div>
          </div>

          {/* Property Details */}
          <div className="flex items-center gap-2 text-sm text-[#717171]">
            <span>
              {property.guests} guests · {property.bedrooms} bedrooms
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-1.5 pt-1 relative">
            <span className="font-mono font-semibold text-lg text-[#222222]">
              ${property.pricePerNight}
            </span>
            <span className="text-sm text-[#717171]">/ night</span>

            {/* Price Tooltip */}
            {showPriceTooltip && (
              <div className="absolute left-0 top-full mt-2 bg-[#222222] text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap z-20 animate-in fade-in slide-in-from-bottom-2 duration-200">
                Total: ${property.totalPrice} (including fees)
                <div className="absolute -top-1 left-4 w-2 h-2 bg-[#222222] rotate-45" />
              </div>
            )}
          </div>

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(property);
            }}
            className="w-full mt-3 py-2.5 border-2 border-[#222222] rounded-lg text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors duration-200"
          >
            Quick View
          </button>
        </div>
      </div>
    </div>
  );
}
