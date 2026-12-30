```tsx{path=src/types/booking.ts}
export type SeatingArea = 'indoor' | 'outdoor' | 'bar' | 'rooftop';

export interface BookingState {
  fullName: string;
  email: string;
  phone: string;
  date: Date;
  timeSlot: string;
  partySize: number;
  seatingArea: SeatingArea;
  specialRequests: string;
  dietaryNotes: string[];
}

export interface BookingConfirmation extends BookingState {
  id: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}
```

```tsx{path=src/components/BookingHeader.tsx}
import { Utensils, Sparkles, PhoneCall } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function BookingHeader() {
  return (
    <header className="border-b bg-amber-950/10 backdrop-blur-md sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-900 text-amber-50 flex items-center justify-center shadow-md">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-amber-950">Maison d'Or</h1>
            <p className="text-xs text-amber-800/80 font-medium">Artisan Bistro & Wine Bar</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Badge variant="outline" className="bg-amber-100/50 border-amber-200 text-amber-900 gap-1.5 py-1 px-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Michelin Recommended 2025</span>
          </Badge>
          <a
            href="tel:+15553428900"
            className="text-xs font-semibold text-amber-950 hover:text-amber-700 flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-full border border-amber-200 shadow-xs transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-800" />
            <span>Concierge: (555) 342-8900</span>
          </a>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/BookingForm.tsx}
import { useState } from 'react';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Clock, CalendarDays, MapPin, Sparkles, Check, UtensilsCrossed, AlertCircle } from 'lucide-react';
import { BookingState, SeatingArea } from '@/types/booking';
import { cn } from '@/lib/utils';

interface BookingFormProps {
  onComplete: (booking: BookingState) => void;
}

const TIME_SLOTS = [
  { time: '12:00 PM', period: 'Lunch', available: true },
  { time: '12:45 PM', period: 'Lunch', available: true },
  { time: '1:30 PM', period: 'Lunch', available: false },
  { time: '5:30 PM', period: 'Dinner', available: true },
  { time: '6:15 PM', period: 'Dinner', available: true },
  { time: '7:00 PM', period: 'Dinner', available: true, popular: true },
  { time: '7:45 PM', period: 'Dinner', available: true, popular: true },
  { time: '8:30 PM', period: 'Dinner', available: true },
  { time: '9:15 PM', period: 'Dinner', available: true },
];

const SEATING_OPTIONS: { id: SeatingArea; label: string; desc: string; icon: string }[] = [
  { id: 'indoor', label: 'Main Dining Room', desc: 'Classic cozy atmosphere near the open kitchen', icon: '🏛️' },
  { id: 'outdoor', label: 'Garden Patio', desc: 'Covered terrace with heaters & botanical ambiance', icon: '🌿' },
  { id: 'rooftop', label: 'Skyline Rooftop', desc: 'Panoramic city views with sunset lighting', icon: '🌇' },
  { id: 'bar', label: 'Chef Counter & Bar', desc: 'Front-row seats to craft cocktails and plating', icon: '🍸' },
];

const DIETARY_TAGS = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Nut Allergy', 'Dairy-Free', 'Halal', 'Keto'];

export function BookingForm({ onComplete }: BookingFormProps) {
  const [date, setDate] = useState<Date>(new Date());
  const [timeSlot, setTimeSlot] = useState<string>('7:00 PM');
  const [partySize, setPartySize] = useState<number>(2);
  const [seatingArea, setSeatingArea] = useState<SeatingArea>('indoor');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [dietaryNotes, setDietaryNotes] = useState<string[]>([]);
  const [error, setError] = useState<string>('');

  const toggleDietary = (tag: string) => {
    setDietaryNotes(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in all contact details so we can confirm your reservation.');
      return;
    }
    if (!timeSlot) {
      setError('Please select a time slot for your table.');
      return;
    }
    setError('');
    onComplete({
      fullName,
      email,
      phone,
      date,
      timeSlot,
      partySize,
      seatingArea,
      specialRequests,
      dietaryNotes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl flex items-center gap-3 text-sm animate-shake">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1: PARTY SIZE */}
      <Card className="border-amber-900/10 shadow-sm bg-white/80 backdrop-blur-xs">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-serif flex items-center gap-2 text-amber-950">
            <Users className="w-5 h-5 text-amber-800" />
            <span>1. Party Size</span>
          </CardTitle>
          <CardDescription>Select the number of guests joining your table</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map(num => (
              <button
                key={num}
                type="button"
                onClick={() => setPartySize(num)}
                className={cn(
                  'w-12 h-12 rounded-xl font-medium text-sm transition-all flex items-center justify-center border',
                  partySize === num
                    ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-md scale-105'
                    : 'bg-amber-50/40 border-amber-200/70 text-amber-950 hover:bg-amber-100/60'
                )}
              >
                {num} {num === 12 ? '+' : ''}
              </button>
            ))}
          </div>
          {partySize > 6 && (
            <p className="text-xs text-amber-700 mt-3 bg-amber-50 p-2.5 rounded-lg border border-amber-200/60 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              Parties of 7 or more will be seated at our Chef's Grand Table with a customized family-style tasting menu option.
            </p>
          )}
        </CardContent>
      </Card>

      {/* STEP 2: DATE & TIME */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Date Picker */}
        <Card className="border-amber-900/10 shadow-sm bg-white/80 backdrop-blur-xs flex flex-col">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-serif flex items-center gap-2 text-amber-950">
              <CalendarDays className="w-5 h-5 text-amber-800" />
              <span>2. Select Date</span>
            </CardTitle>
            <CardDescription>Choose your preferred dining date</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-6">
            <CalendarComponent
              mode="single"
              selected={date}
              onSelect={d => d && setDate(d)}
              disabled={{ before: new Date() }}
              className="rounded-xl border border-amber-200/60 p-3 bg-amber-50/20"
            />
          </CardContent>
        </Card>

        {/* Time Slots */}
        <Card className="border-amber-900/10 shadow-sm bg-white/80 backdrop-blur-xs flex flex-col">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-serif flex items-center gap-2 text-amber-950">
              <Clock className="w-5 h-5 text-amber-800" />
              <span>3. Time Slot</span>
            </CardTitle>
            <CardDescription>Lunch and dinner seatings available</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/70 mb-2">Dinner Service</p>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.filter(s => s.period === 'Dinner').map(slot => (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setTimeSlot(slot.time)}
                      className={cn(
                        'relative py-2.5 px-2 rounded-xl text-xs font-medium transition-all border flex flex-col items-center justify-center',
                        !slot.available && 'opacity-40 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200',
                        slot.available && timeSlot === slot.time
                          ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-md'
                          : slot.available && 'bg-white border-amber-200/80 text-amber-950 hover:bg-amber-50'
                      )}
                    >
                      <span>{slot.time}</span>
                      {slot.popular && slot.available && (
                        <span className="text-[10px] text-amber-600 font-semibold mt-0.5">Popular</span>
                      )}
                      {!slot.available && <span className="text-[10px] mt-0.5">Fully Booked</span>}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/70 mb-2">Lunch Service</p>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.filter(s => s.period === 'Lunch').map(slot => (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setTimeSlot(slot.time)}
                      className={cn(
                        'relative py-2.5 px-2 rounded-xl text-xs font-medium transition-all border flex flex-col items-center justify-center',
                        !slot.available && 'opacity-40 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200',
                        slot.available && timeSlot === slot.time
                          ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-md'
                          : slot.available && 'bg-white border-amber-200/80 text-amber-950 hover:bg-amber-50'
                      )}
                    >
                      <span>{slot.time}</span>
                      {!slot.available && <span className="text-[10px] mt-0.5">Fully Booked</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-amber-900/10 text-xs text-amber-800/80 flex items-center justify-between">
              <span>Selected Slot:</span>
              <span className="font-semibold bg-amber-100 text-amber-950 px-2.5 py-1 rounded-md">
                {timeSlot || 'None selected'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* STEP 3: SEATING AREA */}
      <Card className="border-amber-900/10 shadow-sm bg-white/80 backdrop-blur-xs">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-serif flex items-center gap-2 text-amber-950">
            <MapPin className="w-5 h-5 text-amber-800" />
            <span>4. Preferred Seating Area</span>
          </CardTitle>
          <CardDescription>Choose the ambiance that suits your occasion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SEATING_OPTIONS.map(area => (
              <div
                key={area.id}
                onClick={() => setSeatingArea(area.id)}
                className={cn(
                  'cursor-pointer rounded-xl p-4 border transition-all flex items-start gap-3.5',
                  seatingArea === area.id
                    , 'bg-amber-900/5 border-amber-900 ring-1 ring-amber-900/50 shadow-sm'
                    : 'bg-white border-amber-200/70 hover:border-amber-300'
                )}
              >
                <span className="text-2xl p-2 rounded-lg bg-amber-100/65 shrink-0">{area.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm text-amber-950">{area.label}</h4>
                    {seatingArea === area.id && (
                      <div className="w-5 h-5 rounded-full bg-amber-900 text-amber-50 flex items-center justify-center text-xs">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* STEP 4: GUEST DETAILS & DIETARY */}
      <Card className="border-amber-900/10 shadow-sm bg-white/80 backdrop-blur-xs">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-serif flex items-center gap-2 text-amber-950">
            <UtensilsCrossed className="w-5 h-5 text-amber-800" />
            <span>5. Guest Details & Preferences</span>
          </CardTitle>
          <CardDescription>Tell us who is booking and if you have any dietary restrictions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-xs font-semibold text-amber-950">Full Name *</Label>
              <Input
                id="fullName"
                placeholder="e.g. Eleanor Vance"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="border-amber-200 focus-visible:ring-amber-800"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-semibold text-amber-950">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="eleanor@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="border-amber-200 focus-visible:ring-amber-800"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-xs font-semibold text-amber-950">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 019-2834"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="border-amber-200 focus-visible:ring-amber-800"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-semibold text-amber-950">Dietary Preferences & Allergies</Label>
            <div className="flex flex-wrap gap-2 pt-1">
              {DIETARY_TAGS.map(tag => {
                const isSelected = dietaryNotes.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleDietary(tag)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium transition-all border',
                      isSelected
                        ? 'bg-amber-800 text-white border-amber-800 shadow-xs'
                        : 'bg-amber-50/50 border-amber-200 text-amber-900 hover:bg-amber-100/60'
                    )}
                  >
                    {isSelected ? `✓ ${tag}` : `+ ${tag}`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialRequests" className="text-xs font-semibold text-amber-950">Special Occasion or Notes</Label>
            <Textarea
              id="specialRequests"
              placeholder="Anniversary, birthday, high chair needed, quiet corner preferred..."
              value={specialRequests}
              onChange={e => setSpecialRequests(e.target.value)}
              className="border-amber-200 focus-visible:ring-amber-800 resize-none h-20"
            />
          </div>
        </CardContent>
      </Card>

      <div className="pt-2 flex justify-end">
        <Button
          type="submit"
          size="lg"
          className="bg-amber-900 hover:bg-amber-950 text-amber-50 font-medium px-8 py-6 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
        >
          Review Booking & Confirm
        </Button>
      </div>
    </form>
  );
}
```

```tsx{path=src/components/BookingSummary.tsx}
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Users, MapPin, CheckCircle2, User, Mail, Phone, Sparkles, AlertTriangle } from 'lucide-react';
import { BookingState } from '@/types/booking';

interface BookingSummaryProps {
  booking: BookingState;
  onConfirm: () => void;
  onBack: () => void;
}

export function BookingSummary({ booking, onConfirm, onBack }: BookingSummaryProps) {
  const seatingLabels: Record<string, string> = {
    indoor: 'Main Dining Room',
    outdoor: 'Garden Patio',
    rooftop: 'Skyline Rooftop',
    bar: 'Chef Counter & Bar',
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      <div className="text-center space-y-2 mb-8">
        <Badge variant="outline" className="bg-amber-100 text-amber-900 border-amber-300 px-3 py-1 text-xs">
          Step 2 of 2
        </Badge>
        <h2 className="text-3xl font-serif font-bold text-amber-950">Review Your Reservation</h2>
        <p className="text-sm text-muted-foreground">Please double check your details before confirming your table.</p>
      </div>

      <Card className="border-amber-900/20 shadow-xl bg-white overflow-hidden">
        <div className="bg-gradient-to-r from-amber-900 to-amber-950 text-amber-50 p-6 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold">Reservation Preview</p>
            <h3 className="text-2xl font-serif font-bold mt-1">Maison d'Or Bistro</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-800/50 flex items-center justify-center border border-amber-700/50">
            <Sparkles className="w-6 h-6 text-amber-200" />
          </div>
        </div>

        <CardContent className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-amber-50/40 p-5 rounded-2xl border border-amber-200/60">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Date</p>
                <p className="text-sm font-semibold text-amber-950 mt-0.5">
                  {format(booking.date, 'EEEE, MMMM d, yyyy')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Time Slot</p>
                <p className="text-sm font-semibold text-amber-950 mt-0.5">{booking.timeSlot}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Party Size</p>
                <p className="text-sm font-semibold text-amber-950 mt-0.5">
                  {booking.partySize} {booking.partySize === 1 ? 'Guest' : 'Guests'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Seating Preference</p>
                <p className="text-sm font-semibold text-amber-950 mt-0.5">
                  {seatingLabels[booking.seatingArea]}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">Guest Contact Info</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-amber-200/80 text-sm">
              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-amber-800 shrink-0" />
                <span className="font-medium text-amber-950 truncate">{booking.fullName}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                <span className="font-medium text-amber-950 truncate">{booking.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-800 shrink-0" />
                <span className="font-medium text-amber-950 truncate">{booking.phone}</span>
              </div>
            </div>
          </div>

          {/* Dietary & Notes */}
          {(booking.dietaryNotes.length > 0 || booking.specialRequests) && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">Special Requests & Notes</h4>
              <div className="bg-white p-4 rounded-xl border border-amber-200/80 space-y-3 text-sm">
                {booking.dietaryNotes.length > 0 && (
                  <div>
                    <span className="text-xs text-muted-foreground block mb-1">Dietary Restrictions:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {booking.dietaryNotes.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-amber-100 text-amber-900 border-none text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                {booking.specialRequests && (
                  <div>
                    <span className="text-xs text-muted-foreground block mb-1">Notes:</span>
                    <p className="text-amber-950 italic bg-amber-50/50 p-2.5 rounded-lg border border-amber-100">
                      "{booking.specialRequests}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="bg-amber-100/60 p-4 rounded-xl border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p>
              Tables are held for up to 15 minutes past reservation time. You can modify or cancel your booking anytime via the confirmation link sent to your email.
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="border-amber-300 text-amber-900 hover:bg-amber-50"
            >
              ← Edit Details
            </Button>
            <Button
              type="button"
              onClick={onConfirm}
              className="bg-amber-900 hover:bg-amber-950 text-amber-50 px-8 py-2.5 rounded-xl shadow-md font-medium"
            >
              Confirm Reservation ✓
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/BookingConfirmationView.tsx}
import { format } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Calendar, Clock, Users, MapPin, Printer, RotateCcw, Share2, Sparkles } from 'lucide-react';
import { BookingState } from '@/types/booking';

interface BookingConfirmationViewProps {
  booking: BookingState;
  onReset: () => void;
}

export function BookingConfirmationView({ booking, onReset }: BookingConfirmationViewProps) {
  const confirmationCode = `MD-${Math.floor(100000 + Math.random() * 900000)}`;
  const seatingLabels: Record<string, string> = {
    indoor: 'Main Dining Room',
    outdoor: 'Garden Patio',
    rooftop: 'Skyline Rooftop',
    bar: 'Chef Counter & Bar',
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn py-4">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-md border border-emerald-200">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <Badge variant="outline" className="bg-emerald-50 text-emerald-800 border-emerald-200 px-3 py-1 text-xs">
          Booking Confirmed
        </Badge>
        <h2 className="text-3xl font-serif font-bold text-amber-950">We're Excited to Host You!</h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          A confirmation email and SMS pass have been dispatched to <span className="font-semibold text-amber-950">{booking.email}</span>.
        </p>
      </div>

      <Card className="border-amber-900/20 shadow-xl bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 bg-amber-900 text-amber-50 text-xs font-mono px-4 py-1.5 rounded-bl-xl shadow-xs">
          Ref: {confirmationCode}
        </div>

        <div className="p-6 sm:p-8 space-y-8 pt-8">
          <div className="flex items-center justify-between border-b pb-6">
            <div>
              <h3 className="text-xl font-serif font-bold text-amber-950">Maison d'Or Bistro</h3>
              <p className="text-xs text-muted-foreground">428 Gastronomy Ave, Culinary District</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Party of</p>
              <p className="text-lg font-serif font-bold text-amber-900">{booking.partySize} Guests</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-amber-50/50 p-5 rounded-2xl border border-amber-200/60">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Date</p>
                <p className="text-sm font-semibold text-amber-950">{format(booking.date, 'EEE, MMM d, yyyy')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Time Slot</p>
                <p className="text-sm font-semibold text-amber-950">{booking.timeSlot}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Seating Area</p>
                <p className="text-sm font-semibold text-amber-950">{seatingLabels[booking.seatingArea]}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Primary Guest</p>
                <p className="text-sm font-semibold text-amber-950">{booking.fullName}</p>
              </div>
            </div>
          </div>

          {booking.dietaryNotes.length > 0 && (
            <div className="text-xs space-y-1.5">
              <span className="font-semibold text-amber-950">Dietary Restrictions Noted:</span>
              <div className="flex flex-wrap gap-1.5">
                {booking.dietaryNotes.map(tag => (
                  <Badge key={tag} variant="outline" className="bg-amber-50 text-amber-900 border-amber-200">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="bg-amber-950 text-amber-50 p-4 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Complimentary Valet Parking included with this reservation.</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              variant="outline"
              onClick={handlePrint}
              className="border-amber-300 text-amber-900 hover:bg-amber-50 gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print Pass</span>
            </Button>

            <Button
              onClick={onReset}
              className="bg-amber-900 hover:bg-amber-950 text-amber-50 gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Make Another Booking</span>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { BookingHeader } from '@/components/BookingHeader';
import { BookingForm } from '@/components/BookingForm';
import { BookingSummary } from '@/components/BookingSummary';
import { BookingConfirmationView } from '@/components/BookingConfirmationView';
import { BookingState } from '@/types/booking';
import { Utensils, Award, Clock, ShieldCheck } from 'lucide-react';

export function App() {
  const [step, setStep] = useState<'form' | 'summary' | 'confirmed'>('form');
  const [bookingData, setBookingData] = useState<BookingState | null>(null);

  const handleFormComplete = (booking: BookingState) => {
    setBookingData(booking);
    setStep('summary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmBooking = () => {
    setStep('confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setBookingData(null);
    setStep('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/70 via-stone-50 to-orange-50/50 text-stone-900 font-sans selection:bg-amber-900 selection:text-amber-50">
      <BookingHeader />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Hero Banner for form step */}
        {step === 'form' && (
          <div className="mb-10 text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full">
              Table Reservations
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-950 tracking-tight">
              Reserve Your Culinary Experience
            </h2>
            <p className="text-sm sm:text-base text-amber-900/70 leading-relaxed">
              Join us for an unforgettable dining experience crafted by Chef Laurent. Please select your party size, date, and preferred time slot below.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-medium text-amber-900/80">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-700" />
                <span>2-Hour Table Allocation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-700" />
                <span>Award-Winning Wine List</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>Instant SMS Confirmation</span>
              </div>
            </div>
          </div>
        )}

        {/* Step Views */}
        {step === 'form' && <BookingForm onComplete={handleFormComplete} />}

        {step === 'summary' && bookingData && (
          <BookingSummary
            booking={bookingData}
            onConfirm={handleConfirmBooking}
            onBack={() => setStep('form')}
          />
        )}

        {step === 'confirmed' && bookingData && (
          <BookingConfirmationView booking={bookingData} onReset={handleReset} />
        )}
      </main>

      <footer className="border-t bg-amber-950/5 py-8 mt-20 text-center text-xs text-amber-900/70">
        <div className="max-w-6xl mx-auto px-4 space-y-2">
          <p className="font-serif font-semibold text-amber-950 text-sm">Maison d'Or Bistro & Wine Bar</p>
          <p>Open Tuesday – Sunday: 12:00 PM – 10:30 PM • Closed Mondays</p>
          <p className="pt-2 text-muted-foreground">© {new Date().getFullYear()} Maison d'Or Hospitality Group. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
```