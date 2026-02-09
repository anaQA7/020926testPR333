import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface Filters {
  priceRange: [number, number];
  amenities: string[];
  propertyTypes: string[];
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const amenityOptions = ["WiFi", "Pool", "Kitchen", "Parking", "Beach Access", "Hot Tub", "Gym", "Fireplace"];
const propertyTypeOptions = ["Villa", "House", "Loft", "Cabin", "Cottage", "Estate", "Bungalow"];

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const activeFilterCount = 
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0) +
    filters.amenities.length +
    filters.propertyTypes.length;

  const toggleAmenity = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onChange({ ...filters, amenities: newAmenities });
  };

  const togglePropertyType = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter((t) => t !== type)
      : [...filters.propertyTypes, type];
    onChange({ ...filters, propertyTypes: newTypes });
  };

  const clearFilters = () => {
    onChange({
      priceRange: [0, 1000],
      amenities: [],
      propertyTypes: [],
    });
  };

  return (
    <div className="sticky top-[73px] z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1760px] mx-auto px-8 py-4">
        <div className="flex items-center gap-3">
          {/* Price Range Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <button
                className={`px-5 py-2.5 rounded-full border-2 transition-all duration-200 text-sm font-medium ${
                  filters.priceRange[0] > 0 || filters.priceRange[1] < 1000
                    ? "border-[#222222] bg-[#F7F7F7] shadow-md"
                    : "border-gray-300 bg-white hover:border-gray-400"
                }`}
              >
                Price Range
                {(filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) && (
                  <span className="ml-2 text-airbnb-coral">
                    ${filters.priceRange[0]} - ${filters.priceRange[1]}
                  </span>
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6" align="start">
              <div className="space-y-4">
                <h3 className="font-semibold text-[#222222]">Price Range</h3>
                <div className="space-y-6">
                  <Slider
                    value={filters.priceRange}
                    onValueChange={(value) =>
                      onChange({ ...filters, priceRange: value as [number, number] })
                    }
                    max={1000}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex flex-col">
                      <span className="text-[#717171]">Min price</span>
                      <span className="font-semibold text-[#222222]">
                        ${filters.priceRange[0]}
                      </span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[#717171]">Max price</span>
                      <span className="font-semibold text-[#222222]">
                        ${filters.priceRange[1]}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Amenities Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <button
                className={`px-5 py-2.5 rounded-full border-2 transition-all duration-200 text-sm font-medium ${
                  filters.amenities.length > 0
                    ? "border-[#222222] bg-[#F7F7F7] shadow-md"
                    : "border-gray-300 bg-white hover:border-gray-400"
                }`}
              >
                Amenities
                {filters.amenities.length > 0 && (
                  <span className="ml-2 text-airbnb-coral">
                    ({filters.amenities.length})
                  </span>
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6" align="start">
              <div className="space-y-4">
                <h3 className="font-semibold text-[#222222]">Amenities</h3>
                <div className="space-y-3">
                  {amenityOptions.map((amenity) => (
                    <label
                      key={amenity}
                      className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <Checkbox
                        checked={filters.amenities.includes(amenity)}
                        onCheckedChange={() => toggleAmenity(amenity)}
                      />
                      <span className="text-sm text-[#222222]">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Property Type Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <button
                className={`px-5 py-2.5 rounded-full border-2 transition-all duration-200 text-sm font-medium ${
                  filters.propertyTypes.length > 0
                    ? "border-[#222222] bg-[#F7F7F7] shadow-md"
                    : "border-gray-300 bg-white hover:border-gray-400"
                }`}
              >
                Property Type
                {filters.propertyTypes.length > 0 && (
                  <span className="ml-2 text-airbnb-coral">
                    ({filters.propertyTypes.length})
                  </span>
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6" align="start">
              <div className="space-y-4">
                <h3 className="font-semibold text-[#222222]">Property Type</h3>
                <div className="grid grid-cols-2 gap-3">
                  {propertyTypeOptions.map((type) => (
                    <label
                      key={type}
                      className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <Checkbox
                        checked={filters.propertyTypes.includes(type)}
                        onCheckedChange={() => togglePropertyType(type)}
                      />
                      <span className="text-sm text-[#222222]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Active Filters Display */}
          {filters.amenities.map((amenity) => (
            <button
              key={amenity}
              onClick={() => toggleAmenity(amenity)}
              className="px-4 py-2 rounded-full border-2 border-[#222222] bg-[#F7F7F7] shadow-md text-sm font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors"
            >
              {amenity}
              <X className="w-3.5 h-3.5" />
            </button>
          ))}

          {filters.propertyTypes.map((type) => (
            <button
              key={type}
              onClick={() => togglePropertyType(type)}
              className="px-4 py-2 rounded-full border-2 border-[#222222] bg-[#F7F7F7] shadow-md text-sm font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors"
            >
              {type}
              <X className="w-3.5 h-3.5" />
            </button>
          ))}

          {/* Clear All */}
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              onClick={clearFilters}
              className="ml-auto text-sm font-medium text-[#717171] hover:text-[#222222] underline"
            >
              Clear all
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
