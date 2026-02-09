import { useState, useEffect, useRef } from "react";
import { mockProperties, Property } from "@/data/mockProperties";
import { SearchHeader } from "@/components/discovery/SearchHeader";
import { FilterBar, Filters } from "@/components/discovery/FilterBar";
import { PropertyCard } from "@/components/discovery/PropertyCard";
import { MapPanel } from "@/components/discovery/MapPanel";
import { QuickViewModal } from "@/components/discovery/QuickViewModal";
import { Skeleton } from "@/components/ui/skeleton";
import { DateRange } from "react-day-picker";

export function PropertyDiscovery() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>([]);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);

  const [filters, setFilters] = useState<Filters>({
    priceRange: [0, 1000],
    amenities: [],
    propertyTypes: [],
  });

  const [searchParams, setSearchParams] = useState<{
    destination: string;
    dateRange: DateRange | undefined;
    guests: number;
  }>({
    destination: "",
    dateRange: undefined,
    guests: 2,
  });

  // Apply filters to properties
  const applyFilters = () => {
    let filtered = [...mockProperties];

    // Price filter
    filtered = filtered.filter(
      (p) =>
        p.pricePerNight >= filters.priceRange[0] &&
        p.pricePerNight <= filters.priceRange[1]
    );

    // Amenities filter
    if (filters.amenities.length > 0) {
      filtered = filtered.filter((p) =>
        filters.amenities.every((amenity) => p.amenities.includes(amenity))
      );
    }

    // Property type filter
    if (filters.propertyTypes.length > 0) {
      filtered = filtered.filter((p) =>
        filters.propertyTypes.includes(p.propertyType)
      );
    }

    // Search filter (destination)
    if (searchParams.destination) {
      filtered = filtered.filter((p) =>
        p.location.toLowerCase().includes(searchParams.destination.toLowerCase())
      );
    }

    // Guest filter
    filtered = filtered.filter((p) => p.guests >= searchParams.guests);

    return filtered;
  };

  // Load properties with animation
  useEffect(() => {
    const filtered = applyFilters();
    setProperties(filtered);
    setDisplayedProperties(filtered.slice(0, 6));
    setHasMore(filtered.length > 6);
  }, [filters, searchParams]);

  // Infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreProperties();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading, displayedProperties]);

  const loadMoreProperties = () => {
    setIsLoading(true);

    // Simulate loading delay
    setTimeout(() => {
      const currentLength = displayedProperties.length;
      const nextBatch = properties.slice(currentLength, currentLength + 6);

      setDisplayedProperties((prev) => [...prev, ...nextBatch]);
      setHasMore(currentLength + 6 < properties.length);
      setIsLoading(false);
    }, 800);
  };

  const handleWishlistToggle = (propertyId: string) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId ? { ...p, isWishlisted: !p.isWishlisted } : p
      )
    );
    setDisplayedProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId ? { ...p, isWishlisted: !p.isWishlisted } : p
      )
    );
  };

  const handlePropertyCardClick = (property: Property) => {
    const element = document.getElementById(`property-${property.id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setHoveredPropertyId(property.id);
      setTimeout(() => setHoveredPropertyId(null), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Search Header */}
      <SearchHeader onSearch={setSearchParams} />

      {/* Filter Bar */}
      <FilterBar filters={filters} onChange={setFilters} />

      {/* Main Content */}
      <div className="relative">
        {/* Property Grid */}
        <div className="pr-[45%] min-h-screen">
          <div className="max-w-[1200px] mx-auto px-8 py-8">
            {displayedProperties.length === 0 && !isLoading ? (
              <div className="text-center py-20">
                <h2 className="font-display text-2xl text-[#222222] mb-4">
                  No properties found
                </h2>
                <p className="text-[#717171]">
                  Try adjusting your filters or search criteria
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedProperties.map((property, index) => (
                    <div
                      key={property.id}
                      id={`property-${property.id}`}
                      className="animate-in fade-in slide-in-from-bottom-4 duration-400"
                      style={{
                        animationDelay: `${(index % 6) * 40}ms`,
                        animationFillMode: "backwards",
                      }}
                    >
                      <PropertyCard
                        property={property}
                        onHover={setHoveredPropertyId}
                        onWishlistToggle={handleWishlistToggle}
                        onQuickView={setSelectedProperty}
                      />
                    </div>
                  ))}
                </div>

                {/* Loading Skeletons */}
                {isLoading && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="space-y-3">
                        <Skeleton className="aspect-[4/3] rounded-2xl" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Intersection Observer Target */}
                <div ref={observerTarget} className="h-20" />
              </>
            )}
          </div>
        </div>

        {/* Map Panel */}
        <MapPanel
          properties={displayedProperties}
          hoveredPropertyId={hoveredPropertyId}
          onPropertyClick={handlePropertyCardClick}
        />
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
