import { X, Star, MapPin, Users, Home, Sparkles, Calendar } from "lucide-react";
import { Property } from "@/data/mockProperties";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface QuickViewModalProps {
  property: Property | null;
  onClose: () => void;
}

export function QuickViewModal({ property, onClose }: QuickViewModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-4xl sm:max-h-[90vh] overflow-y-auto sm:rounded-3xl shadow-2xl animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center shadow-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Gallery */}
        <div className="relative aspect-[16/9] bg-gray-100">
          <img
            src={property.images[selectedImage]}
            alt={property.title}
            className="w-full h-full object-cover"
          />

          {/* Image Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {property.images.map((image, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                  idx === selectedImage
                    ? "border-white scale-110"
                    : "border-white/50 opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={image}
                  alt={`${property.title} ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="font-display font-bold text-3xl text-[#222222] mb-2">
                  {property.title}
                </h2>
                <div className="flex items-center gap-4 text-sm text-[#717171]">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#222222] stroke-[#222222]" />
                    <span className="font-semibold text-[#222222]">
                      {property.rating}
                    </span>
                    <span>({property.reviewCount} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Host Info */}
              <div className="flex items-center gap-3">
                <Avatar className="w-14 h-14 border-2 border-gray-200">
                  <AvatarImage src={property.host.avatar} />
                  <AvatarFallback>{property.host.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-[#222222]">
                    Hosted by {property.host.name}
                  </p>
                  {property.host.isSuperhost && (
                    <Badge className="bg-airbnb-teal text-white text-xs mt-1">
                      ★ Superhost
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-6 py-4 border-y border-gray-200">
              <div className="flex items-center gap-2 text-[#717171]">
                <Users className="w-5 h-5" />
                <span className="text-sm">
                  {property.guests} guests
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#717171]">
                <Home className="w-5 h-5" />
                <span className="text-sm">
                  {property.bedrooms} bedrooms
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#717171]">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm">
                  {property.bathrooms} bathrooms
                </span>
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div>
            <h3 className="font-semibold text-lg text-[#222222] mb-2">
              Property Type
            </h3>
            <p className="text-[#717171]">{property.propertyType}</p>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="font-semibold text-lg text-[#222222] mb-3">
              What this place offers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-3 py-2 px-3 rounded-lg bg-gray-50"
                >
                  <Sparkles className="w-4 h-4 text-[#717171]" />
                  <span className="text-sm text-[#222222]">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Availability Calendar Placeholder */}
          <div>
            <h3 className="font-semibold text-lg text-[#222222] mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Check Availability
            </h3>
            <div className="bg-gradient-to-br from-cream to-white rounded-xl border-2 border-gray-200 p-8 text-center">
              <p className="text-[#717171] mb-2">
                Select your dates to see availability
              </p>
              <p className="text-sm text-[#717171]">
                Calendar feature coming soon
              </p>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="sticky bottom-0 -mx-8 -mb-8 bg-white border-t border-gray-200 p-6 flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono font-bold text-2xl text-[#222222]">
                  ${property.pricePerNight}
                </span>
                <span className="text-[#717171]">/ night</span>
              </div>
              <p className="text-sm text-[#717171] mt-1">
                ${property.totalPrice} total (including fees)
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-[#222222] text-[#222222] hover:bg-gray-50"
              >
                Save for Later
              </Button>
              <Button
                size="lg"
                className="bg-airbnb-coral hover:bg-airbnb-coral/90 text-white px-8"
              >
                Reserve Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
