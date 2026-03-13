import { useState, useEffect } from 'react';
import { X, Check, Calendar, User, Mail, Phone, Scissors, ChevronLeft, Loader2, CreditCard, Wallet, Upload } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format, addDays } from 'date-fns';
import type { BookingFormData, Service, Artist, Booking, Transaction } from '@/types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30',
];

const generateBookedSlots = () => {
  const booked: Record<string, string[]> = {};
  const today = new Date();
  
  for (let i = 0; i < 14; i++) {
    const date = addDays(today, i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const numBooked = Math.floor(Math.random() * 3) + 2;
    const dayBooked: string[] = [];
    
    for (let j = 0; j < numBooked; j++) {
      const randomSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];
      if (!dayBooked.includes(randomSlot)) {
        dayBooked.push(randomSlot);
      }
    }
    
    booked[dateStr] = dayBooked;
  }
  
  return booked;
};

const bookedSlots = generateBookedSlots();

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [gcashProof, setGcashProof] = useState<string>('');
  
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    serviceId: '',
    artistId: '',
    date: '',
    time: '',
    notes: '',
    paymentMethod: 'cash',
  });

  useEffect(() => {
    if (isOpen) {
      // Load services and artists
      const storedServices = JSON.parse(localStorage.getItem('infinity_services') || '[]');
      const storedArtists = JSON.parse(localStorage.getItem('infinity_artists') || '[]');
      setServices(storedServices.filter((s: Service) => s.isActive));
      setArtists(storedArtists.filter((a: Artist) => a.isActive));
      
      // Reset form
      setStep(1);
      setIsSuccess(false);
      setGcashProof('');
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceId: '',
        artistId: '',
        date: '',
        time: '',
        notes: '',
        paymentMethod: 'cash',
      });
    }
  }, [isOpen]);

  const handleServiceSelect = (serviceId: string) => {
    setFormData({ ...formData, serviceId });
    setStep(2);
  };

  const handleArtistSelect = (artistId: string) => {
    setFormData({ ...formData, artistId });
    setStep(3);
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setFormData({ ...formData, date: format(date, 'yyyy-MM-dd'), time: '' });
    }
  };

  const handleTimeSelect = (time: string) => {
    setFormData({ ...formData, time });
    setStep(4);
  };

  const handlePaymentMethodSelect = (method: 'cash' | 'gcash') => {
    setFormData({ ...formData, paymentMethod: method });
    if (method === 'cash') {
      setStep(5);
    }
  };

  const handleGcashProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGcashProof(reader.result as string);
        setStep(5);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const selectedService = services.find(s => s.id === formData.serviceId);
    const selectedArtist = artists.find(a => a.id === formData.artistId);
    
    if (!selectedService || !selectedArtist) {
      setIsSubmitting(false);
      return;
    }

    // Create booking
    const newBooking: Booking = {
      id: `BK${Date.now()}`,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      serviceId: formData.serviceId,
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      artistId: formData.artistId,
      artistName: selectedArtist.name,
      date: formData.date,
      time: formData.time,
      notes: formData.notes,
      paymentMethod: formData.paymentMethod,
      paymentStatus: formData.paymentMethod === 'cash' ? 'verified' : 'pending',
      paymentProof: gcashProof,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    // Save booking
    const bookings = JSON.parse(localStorage.getItem('infinity_bookings') || '[]');
    bookings.push(newBooking);
    localStorage.setItem('infinity_bookings', JSON.stringify(bookings));

    // Create transaction record (for cash payments, auto-verify; for GCash, wait for admin)
    if (formData.paymentMethod === 'cash') {
      const commission = Math.round(selectedService.price * (selectedArtist.commissionRate / 100));
      const transaction: Transaction = {
        id: `TX${Date.now()}`,
        bookingId: newBooking.id,
        artistId: selectedArtist.id,
        artistName: selectedArtist.name,
        serviceName: selectedService.name,
        amount: selectedService.price,
        commission: selectedService.price - commission,
        artistEarnings: commission,
        paymentMethod: 'cash',
        paymentStatus: 'verified',
        date: formData.date,
        createdAt: new Date().toISOString(),
      };
      
      const transactions = JSON.parse(localStorage.getItem('infinity_transactions') || '[]');
      transactions.push(transaction);
      localStorage.setItem('infinity_transactions', JSON.stringify(transactions));
    }

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const isSlotAvailable = (time: string) => {
    if (!formData.date) return true;
    const booked = bookedSlots[formData.date] || [];
    return !booked.includes(time);
  };

  const getSelectedService = () => services.find(s => s.id === formData.serviceId);
  const getSelectedArtist = () => artists.find(a => a.id === formData.artistId);

  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="bg-white border border-border max-w-md p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-gold" />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-3">
              Booking Confirmed!
            </h3>
            <p className="text-foreground/60 mb-6">
              Thank you, {formData.name}. Your appointment for{' '}
              <span className="text-gold">{getSelectedService()?.name}</span> with{' '}
              <span className="text-gold">{getSelectedArtist()?.name}</span> on{' '}
              {format(new Date(formData.date), 'MMMM d')} at {formData.time} has been confirmed.
            </p>
            {formData.paymentMethod === 'gcash' && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
                <p className="text-yellow-700 text-sm">
                  Your GCash payment is pending verification. We'll send you a confirmation email once verified.
                </p>
              </div>
            )}
            <p className="text-sm text-foreground/40 mb-6">
              A confirmation email has been sent to {formData.email}
            </p>
            <Button onClick={onClose} className="btn-primary w-full">
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white border border-border max-w-2xl max-h-[90vh] overflow-y-auto p-0">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-4">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="p-2 hover:bg-cream rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
            )}
            <h3 className="font-display text-xl text-foreground">
              {step === 1 && 'Select Service'}
              {step === 2 && 'Select Artist'}
              {step === 3 && 'Select Date & Time'}
              {step === 4 && 'Payment Method'}
              {step === 5 && 'Your Details'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-cream rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Progress */}
        <div className="px-6 py-4 flex gap-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-gold' : 'bg-border'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div className="space-y-3">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleServiceSelect(service.id)}
                  className="w-full p-4 bg-cream rounded-2xl border border-border hover:border-gold/50 hover:bg-cream-dark transition-all text-left group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                        <Scissors className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-label text-sm uppercase tracking-wide text-foreground group-hover:text-gold transition-colors">
                          {service.name}
                        </h4>
                        <p className="text-sm text-foreground/40">{service.duration} min · {service.category}</p>
                      </div>
                    </div>
                    <span className="font-label text-sm text-gold">₱{service.price}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Select Artist */}
          {step === 2 && (
            <div className="space-y-3">
              <div className="p-4 bg-gold/10 rounded-2xl border border-gold/30 mb-4">
                <div className="flex items-center gap-3">
                  <Scissors className="w-5 h-5 text-gold" />
                  <div>
                    <p className="text-sm text-foreground/50">Selected Service</p>
                    <p className="font-label text-foreground">{getSelectedService()?.name}</p>
                  </div>
                </div>
              </div>
              
              <p className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-3">Choose your stylist</p>
              
              {artists.map((artist) => (
                <button
                  key={artist.id}
                  onClick={() => handleArtistSelect(artist.id)}
                  className="w-full p-4 bg-cream rounded-2xl border border-border hover:border-gold/50 hover:bg-cream-dark transition-all text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-gold" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-label text-foreground group-hover:text-gold transition-colors">
                        {artist.name}
                      </h4>
                      <div className="flex gap-2 mt-1">
                        {artist.specialties.slice(0, 3).map(s => (
                          <span key={s} className="text-xs px-2 py-0.5 bg-white rounded-full text-foreground/50">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Step 3: Date & Time */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="p-4 bg-gold/10 rounded-2xl border border-gold/30">
                <div className="flex items-center gap-3">
                  <Scissors className="w-5 h-5 text-gold" />
                  <div>
                    <p className="text-sm text-foreground/50">{getSelectedService()?.name}</p>
                    <p className="font-label text-foreground text-sm">with {getSelectedArtist()?.name}</p>
                  </div>
                </div>
              </div>

              <div>
                <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-3 block">
                  Select Date
                </Label>
                <CalendarComponent
                  mode="single"
                  selected={formData.date ? new Date(formData.date) : undefined}
                  onSelect={handleDateSelect}
                  disabled={(date) => date < new Date() || date > addDays(new Date(), 14)}
                  className="bg-cream rounded-2xl border border-border p-4"
                />
              </div>

              {formData.date && (
                <div>
                  <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-3 block">
                    Available Times
                  </Label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((time) => {
                      const available = isSlotAvailable(time);
                      return (
                        <button
                          key={time}
                          onClick={() => available && handleTimeSelect(time)}
                          disabled={!available}
                          className={`p-2 rounded-lg text-sm font-label transition-all ${
                            available
                              ? 'bg-cream text-foreground hover:bg-gold/20 hover:text-gold border border-border'
                              : 'bg-cream/50 text-foreground/30 cursor-not-allowed border border-border/50'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Payment Method */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="p-4 bg-gold/10 rounded-2xl border border-gold/30">
                <p className="text-sm text-foreground/50">Booking Summary</p>
                <p className="font-label text-foreground">{getSelectedService()?.name}</p>
                <p className="text-sm text-foreground/50">with {getSelectedArtist()?.name}</p>
                <p className="text-sm text-foreground/50">{format(new Date(formData.date), 'MMMM d')} at {formData.time}</p>
                <p className="text-gold font-medium mt-2">₱{getSelectedService()?.price}</p>
              </div>

              <div>
                <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-3 block">
                  Select Payment Method
                </Label>
                <div className="space-y-3">
                  <button
                    onClick={() => handlePaymentMethodSelect('cash')}
                    className="w-full p-4 bg-cream rounded-2xl border border-border hover:border-gold/50 transition-all text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                        <Wallet className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-label text-foreground">Cash Payment</h4>
                        <p className="text-sm text-foreground/50">Pay at the salon</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handlePaymentMethodSelect('gcash')}
                    className="w-full p-4 bg-cream rounded-2xl border border-border hover:border-gold/50 transition-all text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-label text-foreground">GCash</h4>
                        <p className="text-sm text-foreground/50">Pay via GCash (pending verification)</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4b: GCash Proof Upload */}
          {step === 4 && formData.paymentMethod === 'gcash' && !gcashProof && (
            <div className="mt-6 p-6 bg-blue-50 rounded-2xl border border-blue-200">
              <p className="font-label text-sm text-blue-800 mb-4">Upload GCash Payment Screenshot</p>
              <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center">
                <Upload className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleGcashProofUpload}
                  className="hidden"
                  id="gcash-upload"
                />
                <label
                  htmlFor="gcash-upload"
                  className="cursor-pointer text-blue-600 hover:text-blue-700 text-sm"
                >
                  Click to upload screenshot
                </label>
              </div>
            </div>
          )}

          {/* Step 5: Customer Details */}
          {step === 5 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Summary */}
              <div className="p-4 bg-cream rounded-2xl border border-border space-y-2">
                <div className="flex items-center gap-3">
                  <Scissors className="w-4 h-4 text-gold" />
                  <span className="text-sm text-foreground">{getSelectedService()?.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-gold" />
                  <span className="text-sm text-foreground">{getSelectedArtist()?.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-gold" />
                  <span className="text-sm text-foreground">
                    {format(new Date(formData.date), 'MMMM d, yyyy')} at {formData.time}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {formData.paymentMethod === 'gcash' ? <CreditCard className="w-4 h-4 text-blue-500" /> : <Wallet className="w-4 h-4 text-green-500" />}
                  <span className="text-sm text-foreground capitalize">{formData.paymentMethod}</span>
                </div>
              </div>

              <div>
                <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                  Full Name *
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="pl-10 bg-cream border-border text-foreground placeholder:text-foreground/30 focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                  Email *
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                  <Input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="pl-10 bg-cream border-border text-foreground placeholder:text-foreground/30 focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                  Phone *
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                  <Input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+44 123 456 7890"
                    className="pl-10 bg-cream border-border text-foreground placeholder:text-foreground/30 focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                  Notes (Optional)
                </Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any special requests or notes..."
                  className="bg-cream border-border text-foreground placeholder:text-foreground/30 focus:border-gold min-h-[100px]"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Confirming...
                  </>
                ) : (
                  'Confirm Booking'
                )}
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
