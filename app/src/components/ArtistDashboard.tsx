import { useState, useEffect } from 'react';
import { 
  X, Calendar, DollarSign, TrendingUp, LogOut, 
  User, Star
} from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useAuth } from '@/context/AuthContext';
import type { Booking, Transaction } from '@/types';

interface ArtistDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ArtistDashboard({ isOpen, onClose }: ArtistDashboardProps) {
  const { artist, logout } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'earnings'>('overview');

  useEffect(() => {
    if (isOpen && artist) {
      const allBookings = JSON.parse(localStorage.getItem('infinity_bookings') || '[]');
      const allTransactions = JSON.parse(localStorage.getItem('infinity_transactions') || '[]');
      
      setBookings(allBookings.filter((b: Booking) => b.artistId === artist.id));
      setTransactions(allTransactions.filter((t: Transaction) => t.artistId === artist.id));
    }
  }, [isOpen, artist]);

  if (!artist) return null;

  // Calculate stats
  const totalEarnings = transactions.reduce((sum, t) => sum + t.artistEarnings, 0);
  const totalBookings = bookings.length;
  const completedBookings = bookings.filter(b => b.status === 'completed').length;

  // Monthly earnings
  const currentMonth = new Date().getMonth();
  const monthlyEarnings = transactions
    .filter(t => new Date(t.date).getMonth() === currentMonth)
    .reduce((sum, t) => sum + t.artistEarnings, 0);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-cream rounded-xl border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-gold" />
                  </div>
                  <p className="text-sm text-foreground/50">Total Earnings</p>
                </div>
                <p className="text-3xl font-display text-gold">₱{totalEarnings}</p>
              </div>
              
              <div className="p-6 bg-cream rounded-xl border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm text-foreground/50">This Month</p>
                </div>
                <p className="text-3xl font-display text-green-600">₱{monthlyEarnings}</p>
              </div>
              
              <div className="p-6 bg-cream rounded-xl border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-sm text-foreground/50">Total Bookings</p>
                </div>
                <p className="text-3xl font-display text-foreground">{totalBookings}</p>
              </div>
              
              <div className="p-6 bg-cream rounded-xl border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-sm text-foreground/50">Completed</p>
                </div>
                <p className="text-3xl font-display text-purple-600">{completedBookings}</p>
              </div>
            </div>

            {/* Recent Bookings */}
            <div>
              <h4 className="font-label text-sm uppercase tracking-wide text-foreground/50 mb-4">Recent Bookings</h4>
              <div className="space-y-3">
                {bookings.slice(0, 5).map(booking => (
                  <div key={booking.id} className="p-4 bg-cream rounded-xl border border-border">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-label text-foreground">{booking.serviceName}</p>
                        <p className="text-sm text-foreground/50">{booking.customerName}</p>
                        <p className="text-sm text-foreground/40">{booking.date} at {booking.time}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gold font-medium">₱{booking.servicePrice}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          booking.status === 'completed' ? 'bg-green-500/20 text-green-600' :
                          booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-600' :
                          'bg-yellow-500/20 text-yellow-600'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <p className="text-center text-foreground/40 py-8">No bookings yet</p>
                )}
              </div>
            </div>
          </div>
        );

      case 'bookings':
        return (
          <div>
            <h3 className="font-display text-xl mb-6">My Bookings</h3>
            <div className="space-y-4">
              {bookings.map(booking => (
                <div key={booking.id} className="p-4 bg-cream rounded-xl border border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-label text-foreground">{booking.serviceName}</p>
                      <p className="text-sm text-foreground/50">{booking.customerName}</p>
                      <p className="text-sm text-foreground/50">{booking.customerPhone}</p>
                      <p className="text-sm text-foreground/40 mt-1">{booking.date} at {booking.time}</p>
                      {booking.notes && (
                        <p className="text-sm text-foreground/40 mt-2 italic">"{booking.notes}"</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-gold font-medium">₱{booking.servicePrice}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        booking.status === 'completed' ? 'bg-green-500/20 text-green-600' :
                        booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-600' :
                        'bg-yellow-500/20 text-yellow-600'
                      }`}>
                        {booking.status}
                      </span>
                      <p className="text-xs text-foreground/40 mt-1 capitalize">{booking.paymentMethod}</p>
                    </div>
                  </div>
                </div>
              ))}
              {bookings.length === 0 && (
                <p className="text-center text-foreground/40 py-8">No bookings yet</p>
              )}
            </div>
          </div>
        );

      case 'earnings':
        return (
          <div>
            <h3 className="font-display text-xl mb-6">Earnings History</h3>
            <div className="space-y-4">
              {transactions.map(t => (
                <div key={t.id} className="p-4 bg-cream rounded-xl border border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-label text-foreground">{t.serviceName}</p>
                      <p className="text-sm text-foreground/50">{new Date(t.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-medium text-gold">₱{t.artistEarnings}</p>
                      <p className="text-xs text-foreground/40">Total: ₱{t.amount}</p>
                      <p className="text-xs text-foreground/40">Commission: ₱{t.commission}</p>
                    </div>
                  </div>
                </div>
              ))}
              {transactions.length === 0 && (
                <p className="text-center text-foreground/40 py-8">No earnings yet</p>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white border border-border max-w-4xl max-h-[90vh] overflow-hidden p-0">
        {/* Header */}
        <div className="sticky top-0 bg-gold z-10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-display text-xl text-white">{artist.name}</h2>
              <p className="text-white/70 text-sm">Artist Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => { logout(); onClose(); }}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="flex h-[calc(90vh-80px)]">
          {/* Sidebar */}
          <div className="w-64 bg-cream border-r border-border p-4">
            {/* Profile Info */}
            <div className="mb-6 pb-6 border-b border-border">
              <p className="text-sm text-foreground/50 mb-1">Commission Rate</p>
              <p className="text-2xl font-display text-gold">{artist.commissionRate}%</p>
              <p className="text-xs text-foreground/40 mt-2">You keep {artist.commissionRate}% of each service</p>
            </div>

            <nav className="space-y-2">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'bookings', label: 'My Bookings', icon: Calendar },
                { id: 'earnings', label: 'Earnings', icon: DollarSign },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === id
                      ? 'bg-gold text-white'
                      : 'text-foreground/60 hover:bg-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-label text-sm">{label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {renderContent()}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
