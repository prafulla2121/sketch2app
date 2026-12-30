```tsx{path=src/types.ts}
export type SeatingArea = "Main Dining" | "Outdoor Patio" | "Chef's Counter" | "Private Booth";

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  seatingArea: SeatingArea;
  specialRequests?: string;
  occasion?: string;
  createdAt: string;
  status: "confirmed" | "cancelled";
}
```

```tsx{path=src/utils/mockData.ts}
import { Booking } from "@/types";

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "RES-9481",
    name: "Eleanor Vance",
    email: "eleanor.v@example.com",
    phone: "+1 (555) 382-9102",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // Tomorrow
    time: "19:00",
    partySize: 4,
    seatingArea: "Main Dining",
    specialRequests: "Window seat preferred if possible.",
    occasion: "Birthday",
    createdAt: new Date().toISOString(),
    status: "confirmed",
  },
  {
    id: "RES-8234",
    name: "Marcus Sterling",
    email: "m.sterling@example.com",
    phone: "+1 (555) 912-4411",
    date: new Date().toISOString().split("T")[0], // Today
    time: "20:30",
    partySize: 2,
    seatingArea: "Chef's Counter",
    specialRequests: "Allergic to shellfish.",
    occasion: "Anniversary",
    createdAt: new Date().toISOString(),
    status: "confirmed",
  },
];

export const TIME_SLOTS = [
  { time: "12:00", period: "Lunch", available: true },
  { time: "12:30", period: "Lunch", available: true },
  { time: "13:00", period: "Lunch", available: false },
  { time: "13:30", period: "Lunch", available: true },
  { time: "17:30", period: "Dinner", available: true },
  { time: "18:00", period: "Dinner", available: true },
  { time: "18:30", period: "Dinner", available: false },
  { time: "19:00", period: "Dinner", available: true },
  { time: "19:30", period: "Dinner", available: true },
  { time: "20:00", period: "Dinner", available: true },
  { time: "20:30", period: "Dinner", available: true },
  { time: "21:00", period: "Dinner", available: false },
];

export const SEATING_OPTIONS: { id: string; name: string; description: string; badge: string; image: string }[] = [
  {
    id: "Main Dining",
    name: "Main Dining Room",
    description: "Vibrant atmosphere surrounded by our elegant botanical interior decor.",
    badge: "Most Popular",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "Outdoor Patio",
    name: "Outdoor Garden Patio",
    description: "Covered terrace with heaters, fairy lights, and starlit ambiance.",
    badge: "Romantic",
    image: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "Chef's Counter",
    name: "Chef's Counter",
    description: "Front-row seats to culinary artistry with direct interaction with the chefs.",
    badge: "Exclusive",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "Private Booth",
    name: "Private Booth",
    description: "Cushioned semicircular booths offering intimate privacy for groups.",
    badge: "Best for Groups",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80",
  },
];
```

```tsx{path=src/components/Header.tsx}
import { UtensilsCrossed, CalendarDays, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  activeTab: "book" | "manage";
  setActiveTab: (tab: "book" | "manage") => void;
  bookingCount: number;
}

export function Header({ activeTab, setActiveTab, bookingCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-stone-900/95 backdrop-blur-md text-stone-100 border-b border-stone-800 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center shadow-lg shadow-amber-900/20 text-stone-950 font-bold">
            <UtensilsCrossed className="w-5 h-5 text-stone-950" />
          </div>
          <div>
            <h1 className="font-serif text-xl tracking-wide font-medium text-stone-100">L'Étoile Verre</h1>
            <p className="text-xs text-amber-500/90 font-sans tracking-widest uppercase">Gastronomy & Lounge</p>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <Button
            variant={activeTab === "book" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("book")}
            className={activeTab === "book" ? "bg-amber-600 text-stone-950 hover:bg-amber-500 font-medium" : "text-stone-300 hover:text-stone-100 hover:bg-stone-800"}
          >
            <CalendarDays className="w-4 h-4 mr-2" />
            New Reservation
          </Button>

          <Button
            variant={activeTab === "manage" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("manage")}
            className={activeTab === "manage" ? "bg-amber-600 text-stone-950 hover:bg-amber-500 font-medium" : "text-stone-300 hover:text-stone-100 hover:bg-stone-800"}
          >
            <BookmarkCheck className="w-4 h-4 mr-2" />
            Reservations ({bookingCount})
          </Button>
        </nav>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/BookingForm.tsx}
import { useState } from "react";
import { Calendar, Clock, Users, MapPin, Sparkles, User, Mail, Phone, ChevronRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TIME_SLOTS, SEATING_OPTIONS } from "@/utils/mockData";
import { Booking, SeatingArea } from "@/types";

interface BookingFormProps {
  onComplete: (booking: Booking) => void;
}

export function BookingForm({ onComplete }: BookingFormProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form states
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [date, setDate] = useState<string>(tomorrowStr);
  const [partySize, setPartySize] = useState<number>(2);
  const [time, setTime] = useState<string>("19:00");
  const [seatingArea, setSeatingArea] = useState<SeatingArea>("Main Dining");
  
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [occasion, setOccasion] = useState<string>("None");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateStep3 = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim() || !email.includes("@")) newErrors.email = "Valid email is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 3) {
      if (!validateStep3()) return;
    }
    setStep((prev) => Math.min(prev + 1, 4) as any);
  };

  const handleConfirmBooking = () => {
    const newBooking: Booking = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      email,
      phone,
      date,
      time,
      partySize,
      seatingArea,
      specialRequests,
      occasion: occasion !== "None" ? occasion : undefined,
      createdAt: new Date().toISOString(),
      status: "confirmed",
    };
    onComplete(newBooking);
  };

  const lunchSlots = TIME_SLOTS.filter((s) => s.period === "Lunch");
  const dinnerSlots = TIME_SLOTS.filter((s) => s.period === "Dinner");

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative max-w-2xl mx-auto mb-3">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-stone-200 z-0" />
          {[
            { num: 1, label: "Date & Party" },
            { num: 2, label: "Time & Seating" },
            { num: 3, label: "Your Details" },
            { num: 4, label: "Confirmation" },
          ].map((s) => {
            const isCompleted = step > s.num;
            const isCurrent = step === s.num;
            return (
              <div key={s.num} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm transition-all duration-300 ${
                    isCompleted
                      ? "bg-amber-600 text-stone-950 shadow-md shadow-amber-900/20"
                      : isCurrent
                      ? "bg-stone-900 text-amber-500 ring-4 ring-amber-500/20"
                      : "bg-stone-100 text-stone-400 border border-stone-200"
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                </div>
                <span
                  className={`text-xs mt-2 font-medium ${
                    isCurrent ? "text-stone-900 font-semibold" : "text-stone-500"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Form Area */}
        <div className="md:col-span-2">
          <Card className="border-stone-200/80 shadow-xl shadow-stone-950/5 bg-white rounded-2xl overflow-hidden">
            {step === 1 && (
              <>
                <CardHeader className="border-b border-stone-100 bg-stone-50/50 pb-6">
                  <CardTitle className="font-serif text-2xl text-stone-900">Select Date & Party Size</CardTitle>
                  <CardDescription>Choose when you wish to dine with us and how many guests will join.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="space-y-3">
                    <Label className="text-stone-700 font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-600" />
                      Reservation Date
                    </Label>
                    <Input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-12 border-stone-200 focus-visible:ring-amber-500 rounded-xl text-stone-800"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-stone-700 font-medium flex items-center gap-2">
                      <Users className="w-4 h-4 text-amber-600" />
                      Party Size
                    </Label>
                    <div className="grid grid-cols-6 gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setPartySize(num)}
                          className={`h-12 rounded-xl font-medium text-sm transition-all duration-200 border flex flex-col items-center justify-center ${
                            partySize === num
                              ? "bg-stone-900 text-amber-400 border-stone-900 shadow-md shadow-stone-900/10"
                              : "bg-white text-stone-700 border-stone-200 hover:border-amber-400 hover:bg-amber-50/30"
                          }`}
                        >
                          <span>{num}</span>
                          <span className="text-[10px] opacity-70">{num === 1 ? "guest" : "guests"}</span>
                        </button>
                      ))}
                    </div>
                    {partySize > 8 && (
                      <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-200 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 shrink-0" />
                        Parties larger than 8 will be seated at our Chef's Long Table with a customized tasting menu option.
                      </p>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="border-t border-stone-100 bg-stone-50/50 px-6 py-4 flex justify-end">
                  <Button
                    onClick={handleNextStep}
                    className="bg-amber-600 text-stone-950 hover:bg-amber-500 px-6 h-11 rounded-xl font-medium shadow-md shadow-amber-900/10"
                  >
                    Continue to Time & Seating
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </>
            )}

            {step === 2 && (
              <>
                <CardHeader className="border-b border-stone-100 bg-stone-50/50 pb-6">
                  <CardTitle className="font-serif text-2xl text-stone-900">Time Slot & Seating Area</CardTitle>
                  <CardDescription>Select your preferred dining time and atmosphere.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  {/* Lunch Slots */}
                  <div className="space-y-3">
                    <Label className="text-stone-700 font-medium flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      Lunch Service
                    </Label>
                    <div className="grid grid-cols-4 gap-2">
                      {lunchSlots.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setTime(slot.time)}
                          className={`py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 border text-center ${
                            !slot.available
                              ? "bg-stone-100 text-stone-300 border-stone-200 cursor-not-allowed line-through"
                              : time === slot.time
                              ? "bg-amber-600 text-stone-950 border-amber-600 shadow-md shadow-amber-900/10 font-bold"
                              : "bg-white text-stone-800 border-stone-200 hover:border-amber-400 hover:bg-amber-50/30"
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dinner Slots */}
                  <div className="space-y-3">
                    <Label className="text-stone-700 font-medium flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      Dinner Service
                    </Label>
                    <div className="grid grid-cols-4 gap-2">
                      {dinnerSlots.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setTime(slot.time)}
                          className={`py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 border text-center ${
                            !slot.available
                              ? "bg-stone-100 text-stone-300 border-stone-200 cursor-not-allowed line-through"
                              : time === slot.time
                              ? "bg-amber-600 text-stone-950 border-amber-600 shadow-md shadow-amber-900/10 font-bold"
                              : "bg-white text-stone-800 border-stone-200 hover:border-amber-400 hover:bg-amber-50/30"
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Seating Preference */}
                  <div className="space-y-3 pt-4 border-t border-stone-100">
                    <Label className="text-stone-700 font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-600" />
                      Seating Area Preference
                    </Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SEATING_OPTIONS.map((opt) => (
                        <div
                          key={opt.id}
                          onClick={() => setSeatingArea(opt.id as SeatingArea)}
                          className={`cursor-pointer rounded-xl border p-4 transition-all duration-200 relative overflow-hidden flex flex-col justify-between ${
                            seatingArea === opt.id
                              ? "border-amber-600 bg-amber-50/40 ring-2 ring-amber-500/20 shadow-sm"
                              : "border-stone-200 hover:border-stone-300 bg-white"
                          }`}
                        >
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-serif font-medium text-stone-900">{opt.name}</h4>
                              <span className="text-[10px] bg-stone-100 text-stone-600 font-medium px-2 py-0.5 rounded-full border border-stone-200">
                                {opt.badge}
                              </span>
                            </div>
                            <p className="text-xs text-stone-500 leading-relaxed">{opt.description}</p>
                          </div>
                          {seatingArea === opt.id && (
                            <div className="absolute bottom-2 right-2 text-amber-600">
                              <CheckCircle2 className="w-5 h-5 fill-amber-600 text-white" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-stone-100 bg-stone-50/50 px-6 py-4 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="border-stone-200 text-stone-700 hover:bg-stone-100 h-11 rounded-xl"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleNextStep}
                    className="bg-amber-600 text-stone-950 hover:bg-amber-500 px-6 h-11 rounded-xl font-medium shadow-md shadow-amber-900/10"
                  >
                    Continue to Guest Details
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </>
            )}

            {step === 3 && (
              <>
                <CardHeader className="border-b border-stone-100 bg-stone-50/50 pb-6">
                  <CardTitle className="font-serif text-2xl text-stone-900">Guest Information</CardTitle>
                  <CardDescription>Please provide your contact details to secure the table.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5 pt-6">
                  <div className="space-y-2">
                    <Label className="text-stone-700 font-medium flex items-center gap-2">
                      <User className="w-4 h-4 text-amber-600" />
                      Full Name
                    </Label>
                    <Input
                      placeholder="e.g. Julian Dupont"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`h-12 border-stone-200 rounded-xl ${errors.name ? "border-rose-500 ring-rose-500/20" : ""}`}
                    />
                    {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-stone-700 font-medium flex items-center gap-2">
                        <Mail className="w-4 h-4 text-amber-600" />
                        Email Address
                      </Label>
                      <Input
                        type="email"
                        placeholder="julian@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`h-12 border-stone-200 rounded-xl ${errors.email ? "border-rose-500 ring-rose-500/20" : ""}`}
                      />
                      {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-stone-700 font-medium flex items-center gap-2">
                        <Phone className="w-4 h-4 text-amber-600" />
                        Phone Number
                      </Label>
                      <Input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`h-12 border-stone-200 rounded-xl ${errors.phone ? "border-rose-500 ring-rose-500/20" : ""}`}
                      />
                      {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-stone-700 font-medium flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      Special Occasion (Optional)
                    </Label>
                    <Select value={occasion} onValueChange={setOccasion}>
                      <SelectTrigger className="h-12 border-stone-200 rounded-xl text-stone-800">
                        <SelectValue placeholder="Select occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="None">None / Regular Dining</SelectItem>
                        <SelectItem value="Birthday">Birthday Celebration</SelectItem>
                        <SelectItem value="Anniversary">Anniversary</SelectItem>
                        <SelectItem value="Business">Business Dinner</SelectItem>
                        <SelectItem value="Date Night">Romantic Date Night</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-stone-700 font-medium">Dietary Requirements & Special Requests</Label>
                    <Textarea
                      placeholder="Let us know about allergies, seating preferences, or high chair requirements..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="border-stone-200 rounded-xl min-h-[100px]"
                    />
                  </div>
                </CardContent>
                <CardFooter className="border-t border-stone-100 bg-stone-50/50 px-6 py-4 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="border-stone-200 text-stone-700 hover:bg-stone-100 h-11 rounded-xl"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleNextStep}
                    className="bg-amber-600 text-stone-950 hover:bg-amber-500 px-6 h-11 rounded-xl font-medium shadow-md shadow-amber-900/10"
                  >
                    Review Reservation
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </>
            )}

            {step === 4 && (
              <>
                <CardHeader className="border-b border-stone-100 bg-stone-50/50 pb-6">
                  <CardTitle className="font-serif text-2xl text-stone-900">Final Confirmation</CardTitle>
                  <CardDescription>Please review your booking details before confirming.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex justify-between items-start mb-6 border-b border-stone-800 pb-4">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-amber-500 font-medium mb-1">Reservation Request</p>
                        <h3 className="font-serif text-2xl font-normal text-stone-100">L'Étoile Verre</h3>
                      </div>
                      <div className="text-right">
                        <span className="inline-block bg-amber-500/20 text-amber-400 text-xs px-3 py-1 rounded-full border border-amber-500/30">
                          {partySize} {partySize === 1 ? "Guest" : "Guests"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm mb-6">
                      <div>
                        <p className="text-stone-400 text-xs mb-1">Date</p>
                        <p className="font-medium text-stone-200 flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-amber-500" />
                          {new Date(date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}
                        </p>
                      </div>
                      <div>
                        <p className="text-stone-400 text-xs mb-1">Time Slot</p>
                        <p className="font-medium text-stone-200 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-amber-500" />
                          {time} PM
                        </p>
                      </div>
                      <div>
                        <p className="text-stone-400 text-xs mb-1">Seating Area</p>
                        <p className="font-medium text-stone-200 flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-amber-500" />
                          {seatingArea}
                        </p>
                      </div>
                    </div>

                    <div className="bg-stone-800/80 rounded-xl p-4 border border-stone-700/50 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-stone-400">Guest Name:</span>
                        <span className="font-medium text-stone-200">{name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Email:</span>
                        <span className="font-medium text-stone-200">{email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Phone:</span>
                        <span className="font-medium text-stone-200">{phone}</span>
                      </div>
                      {occasion !== "None" && (
                        <div className="flex justify-between">
                          <span className="text-stone-400">Occasion:</span>
                          <span className="font-medium text-amber-400">{occasion}</span>
                        </div>
                      )}
                      {specialRequests && (
                        <div className="pt-2 border-t border-stone-700">
                          <span className="text-stone-400 block mb-1">Special Requests:</span>
                          <p className="text-stone-300 italic">{specialRequests}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 leading-relaxed">
                    <p className="font-medium mb-1">Cancellation & Holding Policy</p>
                    We hold your table for up to 15 minutes past your reservation time. If you need to cancel or modify your reservation, please do so at least 4 hours in advance using the Manage Reservations tab.
                  </div>
                </CardContent>
                <CardFooter className="border-t border-stone-100 bg-stone-50/50 px-6 py-4 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep(3)}
                    className="border-stone-200 text-stone-700 hover:bg-stone-100 h-11 rounded-xl"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleConfirmBooking}
                    className="bg-amber-600 text-stone-950 hover:bg-amber-500 px-8 h-11 rounded-xl font-semibold shadow-lg shadow-amber-900/20"
                  >
                    Confirm & Complete Booking
                  </Button>
                </CardFooter>
              </>
            )}
          </Card>
        </div>

        {/* Sidebar Summary Card */}
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <Card className="border-stone-200/80 shadow-md bg-stone-900 text-stone-100 rounded-2xl overflow-hidden">
              <div className="bg-stone-800 px-6 py-4 border-b border-stone-700">
                <h3 className="font-serif text-lg font-medium text-amber-400">Booking Summary</h3>
                <p className="text-xs text-stone-400">Live preview of your selection</p>
              </div>
              <CardContent className="p-6 space-y-5 text-sm">
                <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                  <span className="text-stone-400 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-500" /> Date
                  </span>
                  <span className="font-medium text-stone-200">{date}</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                  <span className="text-stone-400 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500" /> Time
                  </span>
                  <span className="font-medium text-stone-200">{time} PM</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                  <span className="text-stone-400 flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-500" /> Party Size
                  </span>
                  <span className="font-medium text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                    {partySize} {partySize === 1 ? "Guest" : "Guests"}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                  <span className="text-stone-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500" /> Seating
                  </span>
                  <span className="font-medium text-stone-200 text-right">{seatingArea}</span>
                </div>

                <div className="pt-2 text-xs text-stone-400 space-y-1">
                  <p className="font-medium text-stone-300">Dress Code</p>
                  <p>Smart Casual. We kindly request guests avoid athletic wear or beach sandals.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/ConfirmationModal.tsx}
import { CheckCircle2, Calendar, Clock, Users, MapPin, Download, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Booking } from "@/types";

interface ConfirmationModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onViewReservations: () => void;
}

export function ConfirmationModal({ booking, isOpen, onClose, onViewReservations }: ConfirmationModalProps) {
  if (!booking) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-stone-900 text-stone-100 border-stone-800 rounded-2xl shadow-2xl p-6">
        <DialogHeader className="text-center pt-2">
          <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-500/30 text-amber-400">
            <CheckCircle2 className="w-8 h-8 text-amber-400" />
          </div>
          <DialogTitle className="font-serif text-2xl text-stone-100 tracking-wide">Reservation Confirmed!</DialogTitle>
          <DialogDescription className="text-stone-400 text-sm">
            We have successfully reserved your table at L'Étoile Verre. A confirmation email has been sent to <span className="text-amber-400 font-medium">{booking.email}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="my-6 bg-stone-800/70 border border-stone-700/80 rounded-xl p-4 space-y-3 text-sm">
          <div className="flex justify-between items-center pb-2 border-b border-stone-700">
            <span className="text-stone-400 text-xs uppercase tracking-wider">Confirmation ID</span>
            <span className="font-mono text-amber-400 font-bold">{booking.id}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <p className="text-[10px] text-stone-400 uppercase">Date</p>
                <p className="font-medium text-stone-200 text-xs">{booking.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <p className="text-[10px] text-stone-400 uppercase">Time</p>
                <p className="font-medium text-stone-200 text-xs">{booking.time} PM</p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Users className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <p className="text-[10px] text-stone-400 uppercase">Party Size</p>
                <p className="font-medium text-stone-200 text-xs">{booking.partySize} Guests</p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <p className="text-[10px] text-stone-400 uppercase">Seating</p>
                <p className="font-medium text-stone-200 text-xs">{booking.seatingArea}</p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => {
              alert("Reservation details downloaded as calendar invite (.ics simulation).");
            }}
            className="w-full bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700 hover:text-white rounded-xl h-11"
          >
            <Download className="w-4 h-4 mr-2" />
            Add to Calendar
          </Button>
          <Button
            onClick={() => {
              onClose();
              onViewReservations();
            }}
            className="w-full bg-amber-600 text-stone-950 hover:bg-amber-500 font-semibold rounded-xl h-11"
          >
            View All Bookings
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/ManageBookings.tsx}
import { useState } from "react";
import { Calendar, Clock, Users, MapPin, Search, Trash2, CheckCircle2, AlertCircle, Plus } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Booking } from "@/types";

interface ManageBookingsProps {
  bookings: Booking[];
  onCancelBooking: (id: string) => void;
  onNewBookingClick: () => void;
}

export function ManageBookings({ bookings, onCancelBooking, onNewBookingClick }: ManageBookingsProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBookings = bookings.filter(
    (b) =>
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-serif text-3xl font-medium text-stone-900">Manage Reservations</h2>
          <p className="text-sm text-stone-500 mt-1">View upcoming table bookings or make changes.</p>
        </div>
        <Button
          onClick={onNewBookingClick}
          className="bg-amber-600 text-stone-950 hover:bg-amber-500 h-11 rounded-xl font-medium shadow-md shadow-amber-900/10"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Booking
        </Button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <Input
          placeholder="Search by guest name, email, or reservation ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-11 h-12 bg-white border-stone-200 rounded-xl text-stone-800 shadow-sm"
        />
      </div>

      {filteredBookings.length === 0 ? (
        <Card className="border-stone-200 bg-white rounded-2xl p-12 text-center shadow-sm">
          <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3 text-stone-400">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg text-stone-900 font-medium">No reservations found</h3>
          <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
            {searchTerm ? "Try searching with a different keyword or name." : "You don't have any active reservations yet."}
          </p>
          {!searchTerm && (
            <Button
              onClick={onNewBookingClick}
              className="mt-4 bg-amber-600 text-stone-950 hover:bg-amber-500 rounded-xl"
            >
              Book a Table Now
            </Button>
          )}
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => (
            <Card key={b.id} className="border-stone-200/80 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden">
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs bg-stone-100 text-stone-700 font-bold px-2.5 py-1 rounded-md border border-stone-200">
                      {b.id}
                    </span>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 ${
                        b.status === "confirmed"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200"
                      }`}
                    >
                      {b.status === "confirmed" ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                      {b.status.toUpperCase()}
                    </span>
                    {b.occasion && (
                      <span className="text-xs bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full font-medium">
                        {b.occasion}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-medium text-stone-900">{b.name}</h3>
                    <p className="text-xs text-stone-500">
                      {b.email} • {b.phone}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 pt-1">
                    <span className="flex items-center gap-1 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-100">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      {b.date}
                    </span>
                    <span className="flex items-center gap-1 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-100">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {b.time} PM
                    </span>
                    <span className="flex items-center gap-1 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-100">
                      <Users className="w-3.5 h-3.5 text-amber-600" />
                      {b.partySize} Guests
                    </span>
                    <span className="flex items-center gap-1 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-100">
                      <MapPin className="w-3.5 h-3.5 text-amber-600" />
                      {b.seatingArea}
                    </span>
                  </div>

                  {b.specialRequests && (
                    <p className="text-xs text-stone-500 italic bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                      <span className="font-medium text-stone-700 not-italic">Requests:</span> {b.specialRequests}
                    </p>
                  )}
                </div>

                <div className="flex md:flex-col justify-end gap-2 shrink-0 border-t md:border-t-0 pt-4 md:pt-0">
                  {b.status === "confirmed" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (confirm(`Are you sure you want to cancel reservation ${b.id}?`)) {
                          onCancelBooking(b.id);
                        }
                      }}
                      className="border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-xl"
                    >
                      <Trash2 className="w-4 h-4 mr-1.5" />
                      Cancel Booking
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from "react";
import { Header } from "@/components/Header";
import { BookingForm } from "@/components/BookingForm";
import { ManageBookings } from "@/components/ManageBookings";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { INITIAL_BOOKINGS } from "@/utils/mockData";
import { Booking } from "@/types";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  const [activeTab, setActiveTab] = useState<"book" | "manage">("book");
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [newlyCreatedBooking, setNewlyCreatedBooking] = useState<Booking | null>(null);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);

  const handleBookingComplete = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setNewlyCreatedBooking(newBooking);
    setIsConfirmationOpen(true);
    toast.success("Table reserved successfully!");
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b))
    );
    toast.info(`Reservation ${id} has been cancelled.`);
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-sans selection:bg-amber-500 selection:text-stone-950 pb-16">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bookingCount={bookings.filter((b) => b.status === "confirmed").length}
      />

      <main>
        {activeTab === "book" ? (
          <BookingForm onComplete={handleBookingComplete} />
        ) : (
          <ManageBookings
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onNewBookingClick={() => setActiveTab("book")}
          />
        )}
      </main>

      <ConfirmationModal
        booking={newlyCreatedBooking}
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        onViewReservations={() => setActiveTab("manage")}
      />

      <Toaster position="bottom-right" />
    </div>
  );
}
```