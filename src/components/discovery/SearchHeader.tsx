import { useState } from "react";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";

interface SearchHeaderProps {
  onSearch: (params: {
    destination: string;
    dateRange: DateRange | undefined;
    guests: number;
  }) => void;
}

const destinations = [
  "Los Angeles, California",
  "Malibu, California",
  "Santa Barbara, California",
  "Palm Springs, California",
  "Big Bear, California",
  "Hollywood, California",
  "Venice Beach, California",
  "Temecula, California",
];

export function SearchHeader({ onSearch }: SearchHeaderProps) {
  const [destination, setDestination] = useState("");
  const [showDestinations, setShowDestinations] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);
  const [showGuestsPopover, setShowGuestsPopover] = useState(false);

  const filteredDestinations = destinations.filter((dest) =>
    dest.toLowerCase().includes(destination.toLowerCase())
  );

  const handleSearch = () => {
    onSearch({ destination, dateRange, guests });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1760px] mx-auto px-8 py-4">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 mr-8">
            <div className="w-8 h-8 bg-airbnb-coral rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="font-display font-bold text-2xl text-[#222222]">
              airbnb
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-[850px]">
            <div className="flex items-center bg-cream rounded-full shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
              {/* Destination */}
              <div className="flex-1 relative">
                <button
                  onClick={() => setShowDestinations(!showDestinations)}
                  className="w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-white/50 rounded-l-full transition-colors"
                >
                  <MapPin className="w-5 h-5 text-[#717171]" />
                  <div>
                    <p className="text-xs font-semibold text-[#222222]">Where</p>
                    <Input
                      type="text"
                      placeholder="Search destinations"
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        setShowDestinations(true);
                      }}
                      className="border-0 p-0 h-auto text-sm text-[#717171] placeholder:text-[#717171] focus-visible:ring-0 bg-transparent"
                    />
                  </div>
                </button>
                {showDestinations && filteredDestinations.length > 0 && (
                  <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50">
                    {filteredDestinations.map((dest) => (
                      <button
                        key={dest}
                        onClick={() => {
                          setDestination(dest);
                          setShowDestinations(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3"
                      >
                        <MapPin className="w-4 h-4 text-[#717171]" />
                        <span className="text-sm text-[#222222]">{dest}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-px h-8 bg-gray-300" />

              {/* Dates */}
              <Popover>
                <PopoverTrigger asChild>
                  <button className="flex-1 flex items-center gap-3 px-6 py-3 text-left hover:bg-white/50 transition-colors">
                    <Calendar className="w-5 h-5 text-[#717171]" />
                    <div>
                      <p className="text-xs font-semibold text-[#222222]">When</p>
                      <p className="text-sm text-[#717171]">
                        {dateRange?.from ? (
                          dateRange.to ? (
                            <>
                              {format(dateRange.from, "MMM d")} -{" "}
                              {format(dateRange.to, "MMM d")}
                            </>
                          ) : (
                            format(dateRange.from, "MMM d")
                          )
                        ) : (
                          "Add dates"
                        )}
                      </p>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                    className="rounded-2xl"
                  />
                </PopoverContent>
              </Popover>

              <div className="w-px h-8 bg-gray-300" />

              {/* Guests */}
              <Popover open={showGuestsPopover} onOpenChange={setShowGuestsPopover}>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-3 px-6 py-3 text-left hover:bg-white/50 transition-colors">
                    <Users className="w-5 h-5 text-[#717171]" />
                    <div>
                      <p className="text-xs font-semibold text-[#222222]">Who</p>
                      <p className="text-sm text-[#717171]">
                        {guests} {guests === 1 ? "guest" : "guests"}
                      </p>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-6" align="end">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-[#222222]">Guests</p>
                        <p className="text-sm text-[#717171]">Ages 13 or above</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          disabled={guests <= 1}
                        >
                          -
                        </Button>
                        <span className="w-8 text-center font-semibold">{guests}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => setGuests(Math.min(16, guests + 1))}
                          disabled={guests >= 16}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              {/* Search Button */}
              <Button
                onClick={handleSearch}
                className="bg-airbnb-coral hover:bg-airbnb-coral/90 text-white rounded-full h-12 w-12 mr-2 flex items-center justify-center"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
