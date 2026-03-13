import { useState, useEffect } from 'react';
import { 
  X, Users, Scissors, DollarSign, Calendar, 
  Plus, Edit2, Trash2, CheckCircle, XCircle, 
  TrendingUp, LogOut, CreditCard, Wallet
} from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useAuth } from '@/context/AuthContext';
import type { Artist, Service, Booking, Transaction } from '@/types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'artists' | 'services' | 'bookings' | 'transactions' | 'analytics';

export function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('artists');
  const [artists, setArtists] = useState<Artist[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const { logout } = useAuth();

  // Form states
  const [showArtistForm, setShowArtistForm] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Load data
  useEffect(() => {
    if (isOpen) {
      setArtists(JSON.parse(localStorage.getItem('infinity_artists') || '[]'));
      setServices(JSON.parse(localStorage.getItem('infinity_services') || '[]'));
      setBookings(JSON.parse(localStorage.getItem('infinity_bookings') || '[]'));
      setTransactions(JSON.parse(localStorage.getItem('infinity_transactions') || '[]'));
    }
  }, [isOpen]);

  // Initialize default services if none exist
  useEffect(() => {
    const existingServices = JSON.parse(localStorage.getItem('infinity_services') || '[]');
    if (existingServices.length === 0) {
      const defaultServices: Service[] = [
        { id: 'svc-001', name: 'Cut & Style', description: 'Precision cut with blow dry styling', price: 250, duration: 60, category: 'Cut', isActive: true, createdAt: new Date().toISOString() },
        { id: 'svc-002', name: 'Root Tint', description: 'Color touch-up for roots', price: 800, duration: 90, category: 'Color', isActive: true, createdAt: new Date().toISOString() },
        { id: 'svc-003', name: 'Balayage + Toner', description: 'Hand-painted highlights with glossing toner', price: 2500, duration: 180, category: 'Color', isActive: true, createdAt: new Date().toISOString() },
        { id: 'svc-004', name: 'Treatment Add-on', description: 'Deep conditioning or bond repair treatment', price: 500, duration: 30, category: 'Treatment', isActive: true, createdAt: new Date().toISOString() },
        { id: 'svc-005', name: 'Blowout', description: 'Wash and professional blow dry', price: 300, duration: 45, category: 'Styling', isActive: true, createdAt: new Date().toISOString() },
        { id: 'svc-006', name: 'Bridal & Events', description: 'Special occasion styling', price: 3000, duration: 120, category: 'Events', isActive: true, createdAt: new Date().toISOString() },
      ];
      localStorage.setItem('infinity_services', JSON.stringify(defaultServices));
      setServices(defaultServices);
    }
  }, []);

  // Artist CRUD
  const handleSaveArtist = (artistData: Partial<Artist>) => {
    const artistsList = JSON.parse(localStorage.getItem('infinity_artists') || '[]');
    
    if (editingArtist) {
      // Update existing
      const updated = artistsList.map((a: Artist) => 
        a.id === editingArtist.id ? { ...a, ...artistData } : a
      );
      localStorage.setItem('infinity_artists', JSON.stringify(updated));
      setArtists(updated);
    } else {
      // Create new
      const newArtist: Artist = {
        id: `art-${Date.now()}`,
        userId: `user-${Date.now()}`,
        name: artistData.name || '',
        email: artistData.email || '',
        phone: artistData.phone || '',
        bio: artistData.bio || '',
        specialties: artistData.specialties || [],
        commissionRate: artistData.commissionRate || 50,
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('infinity_artists', JSON.stringify([...artistsList, newArtist]));
      setArtists([...artistsList, newArtist]);
    }
    
    setShowArtistForm(false);
    setEditingArtist(null);
  };

  const handleDeleteArtist = (id: string) => {
    const updated = artists.map(a => a.id === id ? { ...a, isActive: false } : a);
    localStorage.setItem('infinity_artists', JSON.stringify(updated));
    setArtists(updated);
  };

  // Service CRUD
  const handleSaveService = (serviceData: Partial<Service>) => {
    const servicesList = JSON.parse(localStorage.getItem('infinity_services') || '[]');
    
    if (editingService) {
      const updated = servicesList.map((s: Service) => 
        s.id === editingService.id ? { ...s, ...serviceData } : s
      );
      localStorage.setItem('infinity_services', JSON.stringify(updated));
      setServices(updated);
    } else {
      const newService: Service = {
        id: `svc-${Date.now()}`,
        name: serviceData.name || '',
        description: serviceData.description || '',
        price: serviceData.price || 0,
        duration: serviceData.duration || 60,
        category: serviceData.category || 'General',
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('infinity_services', JSON.stringify([...servicesList, newService]));
      setServices([...servicesList, newService]);
    }
    
    setShowServiceForm(false);
    setEditingService(null);
  };

  const handleDeleteService = (id: string) => {
    const updated = services.map(s => s.id === id ? { ...s, isActive: false } : s);
    localStorage.setItem('infinity_services', JSON.stringify(updated));
    setServices(updated);
  };

  // Verify payment
  const handleVerifyPayment = (bookingId: string, status: 'verified' | 'rejected') => {
    const updatedBookings = bookings.map(b => 
      b.id === bookingId ? { ...b, paymentStatus: status } : b
    );
    localStorage.setItem('infinity_bookings', JSON.stringify(updatedBookings));
    setBookings(updatedBookings);
  };

  // Calculate analytics
  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalCommission = transactions.reduce((sum, t) => sum + t.commission, 0);
  const totalArtistEarnings = transactions.reduce((sum, t) => sum + t.artistEarnings, 0);
  const pendingPayments = bookings.filter(b => b.paymentStatus === 'pending').length;

  const renderContent = () => {
    switch (activeTab) {
      case 'artists':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl">Artists</h3>
              <button
                onClick={() => { setEditingArtist(null); setShowArtistForm(true); }}
                className="btn-primary flex items-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Artist
              </button>
            </div>
            
            <div className="grid gap-4">
              {artists.filter(a => a.isActive).map(artist => (
                <div key={artist.id} className="p-4 bg-cream rounded-xl border border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-label text-foreground">{artist.name}</h4>
                      <p className="text-sm text-foreground/50">{artist.email}</p>
                      <p className="text-sm text-foreground/50">{artist.phone}</p>
                      <div className="flex gap-2 mt-2">
                        {artist.specialties.map(s => (
                          <span key={s} className="text-xs px-2 py-1 bg-gold/10 text-gold rounded-full">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditingArtist(artist); setShowArtistForm(true); }}
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-foreground/50" />
                      </button>
                      <button
                        onClick={() => handleDeleteArtist(artist.id)}
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-sm text-foreground/60">
                      Commission: <span className="text-gold font-medium">{artist.commissionRate}%</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'services':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl">Services</h3>
              <button
                onClick={() => { setEditingService(null); setShowServiceForm(true); }}
                className="btn-primary flex items-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Service
              </button>
            </div>
            
            <div className="grid gap-4">
              {services.filter(s => s.isActive).map(service => (
                <div key={service.id} className="p-4 bg-cream rounded-xl border border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-label text-foreground">{service.name}</h4>
                      <p className="text-sm text-foreground/50">{service.description}</p>
                      <div className="flex gap-4 mt-2">
                        <span className="text-sm text-gold font-medium">₱{service.price}</span>
                        <span className="text-sm text-foreground/40">{service.duration} min</span>
                        <span className="text-xs px-2 py-0.5 bg-cream-dark rounded-full text-foreground/50">{service.category}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditingService(service); setShowServiceForm(true); }}
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-foreground/50" />
                      </button>
                      <button
                        onClick={() => handleDeleteService(service.id)}
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'bookings':
        return (
          <div>
            <h3 className="font-display text-xl mb-6">Bookings & Payments</h3>
            <div className="grid gap-4">
              {bookings.map(booking => (
                <div key={booking.id} className="p-4 bg-cream rounded-xl border border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-label text-foreground">{booking.serviceName}</h4>
                      <p className="text-sm text-foreground/50">{booking.customerName} · {booking.artistName}</p>
                      <p className="text-sm text-foreground/50">{booking.date} at {booking.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold font-medium">₱{booking.servicePrice}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {booking.paymentMethod === 'gcash' ? (
                          <CreditCard className="w-4 h-4 text-blue-500" />
                        ) : (
                          <Wallet className="w-4 h-4 text-green-500" />
                        )}
                        <span className="text-xs text-foreground/50 uppercase">{booking.paymentMethod}</span>
                      </div>
                    </div>
                  </div>
                  
                  {booking.paymentMethod === 'gcash' && booking.paymentStatus === 'pending' && (
                    <div className="mt-4 pt-4 border-t border-border flex gap-2">
                      <button
                        onClick={() => handleVerifyPayment(booking.id, 'verified')}
                        className="flex items-center gap-1 px-3 py-1.5 bg-green-500/20 text-green-600 rounded-lg text-sm"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Verify
                      </button>
                      <button
                        onClick={() => handleVerifyPayment(booking.id, 'rejected')}
                        className="flex items-center gap-1 px-3 py-1.5 bg-red-500/20 text-red-600 rounded-lg text-sm"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  )}
                  
                  {booking.paymentStatus === 'verified' && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <span className="text-xs px-2 py-1 bg-green-500/20 text-green-600 rounded-full">Payment Verified</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'transactions':
        return (
          <div>
            <h3 className="font-display text-xl mb-6">Transaction History</h3>
            <div className="grid gap-4">
              {transactions.map(t => (
                <div key={t.id} className="p-4 bg-cream rounded-xl border border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-label text-foreground">{t.serviceName}</h4>
                      <p className="text-sm text-foreground/50">{t.artistName}</p>
                      <p className="text-sm text-foreground/40">{new Date(t.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-medium text-foreground">₱{t.amount}</p>
                      <p className="text-xs text-foreground/50">Commission: ₱{t.commission}</p>
                      <p className="text-xs text-gold">Artist: ₱{t.artistEarnings}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div>
            <h3 className="font-display text-xl mb-6">Analytics</h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-6 bg-cream rounded-xl border border-border">
                <p className="text-sm text-foreground/50 mb-1">Total Revenue</p>
                <p className="text-3xl font-display text-gold">₱{totalRevenue}</p>
              </div>
              <div className="p-6 bg-cream rounded-xl border border-border">
                <p className="text-sm text-foreground/50 mb-1">Total Commission</p>
                <p className="text-3xl font-display text-foreground">₱{totalCommission}</p>
              </div>
              <div className="p-6 bg-cream rounded-xl border border-border">
                <p className="text-sm text-foreground/50 mb-1">Artist Earnings</p>
                <p className="text-3xl font-display text-green-600">₱{totalArtistEarnings}</p>
              </div>
              <div className="p-6 bg-cream rounded-xl border border-border">
                <p className="text-sm text-foreground/50 mb-1">Pending Payments</p>
                <p className="text-3xl font-display text-yellow-600">{pendingPayments}</p>
              </div>
            </div>

            {/* Artist Earnings Breakdown */}
            <h4 className="font-label text-sm uppercase tracking-wide text-foreground/50 mb-4">Artist Earnings</h4>
            <div className="grid gap-3">
              {artists.filter(a => a.isActive).map(artist => {
                const artistTransactions = transactions.filter(t => t.artistId === artist.id);
                const artistTotal = artistTransactions.reduce((sum, t) => sum + t.artistEarnings, 0);
                const artistBookings = bookings.filter(b => b.artistId === artist.id).length;
                
                return (
                  <div key={artist.id} className="p-4 bg-cream rounded-xl border border-border flex justify-between items-center">
                    <div>
                      <p className="font-label text-foreground">{artist.name}</p>
                      <p className="text-sm text-foreground/50">{artistBookings} bookings</p>
                    </div>
                    <p className="text-xl font-display text-gold">₱{artistTotal}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white border border-border max-w-5xl max-h-[90vh] overflow-hidden p-0">
        {/* Header */}
        <div className="sticky top-0 bg-gold z-10 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-white">Admin Dashboard</h2>
            <p className="text-white/70 text-sm">Manage your salon operations</p>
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
            <nav className="space-y-2">
              {[
                { id: 'artists', label: 'Artists', icon: Users },
                { id: 'services', label: 'Services', icon: Scissors },
                { id: 'bookings', label: 'Bookings', icon: Calendar },
                { id: 'transactions', label: 'Transactions', icon: DollarSign },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as Tab)}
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

        {/* Artist Form Modal */}
        {showArtistForm && (
          <ArtistFormModal
            artist={editingArtist}
            onSave={handleSaveArtist}
            onClose={() => { setShowArtistForm(false); setEditingArtist(null); }}
          />
        )}

        {/* Service Form Modal */}
        {showServiceForm && (
          <ServiceFormModal
            service={editingService}
            onSave={handleSaveService}
            onClose={() => { setShowServiceForm(false); setEditingService(null); }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

// Artist Form Component
function ArtistFormModal({ artist, onSave, onClose }: { artist: Artist | null; onSave: (data: Partial<Artist>) => void; onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: artist?.name || '',
    email: artist?.email || '',
    phone: artist?.phone || '',
    bio: artist?.bio || '',
    specialties: artist?.specialties?.join(', ') || '',
    commissionRate: artist?.commissionRate || 50,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      specialties: formData.specialties.split(',').map(s => s.trim()).filter(Boolean),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="font-display text-xl mb-4">{artist ? 'Edit Artist' : 'Add Artist'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
            />
          </div>
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
            />
          </div>
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Phone (Password)</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
            />
            <p className="text-xs text-foreground/40 mt-1">Artist will use this as their login password</p>
          </div>
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Specialties (comma separated)</label>
            <input
              type="text"
              value={formData.specialties}
              onChange={e => setFormData({ ...formData, specialties: e.target.value })}
              placeholder="Color, Cutting, Styling"
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
            />
          </div>
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Commission Rate (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.commissionRate}
              onChange={e => setFormData({ ...formData, commissionRate: parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground/60 hover:bg-cream transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 btn-primary">
              {artist ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Service Form Component
function ServiceFormModal({ service, onSave, onClose }: { service: Service | null; onSave: (data: Partial<Service>) => void; onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: service?.name || '',
    description: service?.description || '',
    price: service?.price || 0,
    duration: service?.duration || 60,
    category: service?.category || 'General',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="font-display text-xl mb-4">{service ? 'Edit Service' : 'Add Service'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
            />
          </div>
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Description</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none resize-none"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Price (£)</label>
              <input
                type="number"
                min="0"
                required
                value={formData.price}
                onChange={e => setFormData({ ...formData, price: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
              />
            </div>
            <div>
              <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Duration (min)</label>
              <input
                type="number"
                min="15"
                step="15"
                required
                value={formData.duration}
                onChange={e => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
              />
            </div>
          </div>
          <div>
            <label className="font-label text-xs uppercase text-foreground/50 mb-1 block">Category</label>
            <select
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 bg-cream border border-border rounded-lg focus:border-gold outline-none"
            >
              <option>Cut</option>
              <option>Color</option>
              <option>Treatment</option>
              <option>Styling</option>
              <option>Events</option>
              <option>General</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground/60 hover:bg-cream transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 btn-primary">
              {service ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
