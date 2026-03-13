import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, UserRole, Artist } from '@/types';

interface AuthContextType {
  user: User | null;
  artist: Artist | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Pre-configured accounts
const ADMIN_ACCOUNT = {
  email: 'admin@gmail.com',
  password: 'admin@123',
  name: 'System Administrator',
  role: 'admin' as UserRole,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [artist, setArtist] = useState<Artist | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('infinity_user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      
      // If artist, load artist details
      if (parsed.role === 'artist') {
        const artists = JSON.parse(localStorage.getItem('infinity_artists') || '[]');
        const artistData = artists.find((a: Artist) => a.userId === parsed.id);
        if (artistData) {
          setArtist(artistData);
        }
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Check admin account
    if (email === ADMIN_ACCOUNT.email && password === ADMIN_ACCOUNT.password) {
      const adminUser: User = {
        id: 'admin-001',
        email: ADMIN_ACCOUNT.email,
        name: ADMIN_ACCOUNT.name,
        role: 'admin',
        createdAt: new Date().toISOString(),
      };
      setUser(adminUser);
      localStorage.setItem('infinity_user', JSON.stringify(adminUser));
      return { success: true };
    }

    // Check artist accounts
    const artists = JSON.parse(localStorage.getItem('infinity_artists') || '[]');
    const artistAccount = artists.find((a: Artist) => a.email === email && a.isActive);
    
    if (artistAccount) {
      // For artists, password is their phone number (for simplicity in demo)
      if (password === artistAccount.phone) {
        const artistUser: User = {
          id: artistAccount.userId,
          email: artistAccount.email,
          name: artistAccount.name,
          role: 'artist',
          phone: artistAccount.phone,
          createdAt: artistAccount.createdAt,
        };
        setUser(artistUser);
        setArtist(artistAccount);
        localStorage.setItem('infinity_user', JSON.stringify(artistUser));
        return { success: true };
      }
      return { success: false, error: 'Invalid password' };
    }

    return { success: false, error: 'Account not found' };
  };

  const logout = () => {
    setUser(null);
    setArtist(null);
    localStorage.removeItem('infinity_user');
  };

  return (
    <AuthContext.Provider value={{ user, artist, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
