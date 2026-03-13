import { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, Scissors, CheckCircle, XCircle, AlertCircle, LogOut } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format, parseISO, isToday, isTomorrow, isPast } from 'date-fns';
import type { Booking } from '@/types';

interface OwnerDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OwnerDashboard({ isOpen, onClose }: OwnerDashboardProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<'all' | 'today' | 'upcoming' | 'past'>('all');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'infinity2024') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      const stored = JSON.parse(localStorage.getItem('infinity_bookings') || '[]');
      stored.sort((a: Booking, b: Booking) => {
        const dateA = new Date(`${a.date}T${a.time}`);
        const dateB = new Date(`${b.date}T${b.time}`);
        return dateA.getTime() - dateB.getTime();
      });
      setBookings(stored);
    }
  }, [isOpen, isAuthenticated]);

  const handleStatusChange = (bookingId: string, newStatus: Booking['status']) => {
    const updated = bookings.map(b => 
      b.id === bookingId ? { ...b, status: newStatus } : b
    );
    setBookings(updated);
    localStorage.setItem('infinity_bookings', JSON.stringify(updated));
  };

  const filteredBookings = bookings.filter(booking => {
    const bookingDate = parseISO(booking.date);
    switch (filter) {
      case 'today':
        return isToday(bookingDate);
      case 'upcoming':
        return !isPast(bookingDate) || isToday(bookingDate);
      case 'past':
        return isPast(bookingDate) && !isToday(bookingDate);
      default:
        return true;
    }
  });

  const getStatusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500/20 text-green-600 border-green-500/30">Confirmed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-600 border-yellow-500/30">Pending</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-500/20 text-red-600 border-red-500/30">Cancelled</Badge>;
    }
  };

  const getDateLabel = (dateStr: string) => {
    const date = parseISO(dateStr);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d, yyyy');
  };

  if (!isAuthenticated) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="bg-white border border-border max-w-md p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-gold" />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-2">
              Staff Only
            </h3>
            <p className="text-foreground/50 text-sm">
              Enter the staff password to access the booking dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-foreground placeholder:text-foreground/30 focus:border-gold focus:outline-none"
              />
            </div>
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
            <Button type="submit" className="btn-primary w-full">
              Access Dashboard
            </Button>
          </form>

          <p className="text-center text-xs text-foreground/30 mt-4">
            Hint: Try "infinity2024"
          </p>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white border border-border max-w-4xl max-h-[90vh] overflow-hidden p-0">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="font-display text-2xl text-foreground">
              Booking Dashboard
            </h3>
            <p className="text-sm text-foreground/50">
              Manage your appointments
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAuthenticated(false)}
              className="p-2 hover:bg-cream rounded-full transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-foreground/50" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-cream rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 py-4 border-b border-border">
          <div className="flex gap-2">
            {(['all', 'today', 'upcoming', 'past'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-label capitalize transition-all ${
                  filter === f
                    ? 'bg-gold text-white'
                    : 'bg-cream text-foreground/60 hover:bg-cream-dark'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Bookings List */}
        <div className="overflow-y-auto max-h-[60vh] px-6 py-4">
          {filteredBookings.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
              <p className="text-foreground/40">No bookings found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-4 bg-cream rounded-2xl border border-border"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center">
                        <Scissors className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-label text-foreground">
                          {booking.serviceName}
                        </h4>
                        <p className="text-sm text-foreground/50">
                          {getDateLabel(booking.date)} at {booking.time}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(booking.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-foreground/30" />
                      <span className="text-sm text-foreground/70">{booking.customerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-foreground/30" />
                      <span className="text-sm text-foreground/70">{booking.customerEmail}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-foreground/30" />
                      <span className="text-sm text-foreground/70">{booking.customerPhone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-foreground/30" />
                      <span className="text-sm text-foreground/70">ID: {booking.id}</span>
                    </div>
                  </div>

                  {booking.notes && (
                    <p className="text-sm text-foreground/50 mb-4 p-3 bg-white rounded-lg">
                      "{booking.notes}"
                    </p>
                  )}

                  {/* Actions */}
                  {booking.status !== 'cancelled' && (
                    <div className="flex gap-2">
                      {booking.status === 'pending' && (
                        <button
                          onClick={() => handleStatusChange(booking.id, 'confirmed')}
                          className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-600 rounded-lg text-sm font-label hover:bg-green-500/30 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Confirm
                        </button>
                      )}
                      <button
                        onClick={() => handleStatusChange(booking.id, 'cancelled')}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-600 rounded-lg text-sm font-label hover:bg-red-500/30 transition-colors"
                      >
                        <XCircle className="w-4 h-4" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Stats */}
        <div className="px-6 py-4 border-t border-border bg-cream/50">
          <div className="flex justify-between text-sm">
            <span className="text-foreground/50">
              Total Bookings: <span className="text-foreground">{bookings.length}</span>
            </span>
            <span className="text-foreground/50">
              Confirmed: <span className="text-green-600">{bookings.filter(b => b.status === 'confirmed').length}</span>
            </span>
            <span className="text-foreground/50">
              Pending: <span className="text-yellow-600">{bookings.filter(b => b.status === 'pending').length}</span>
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
