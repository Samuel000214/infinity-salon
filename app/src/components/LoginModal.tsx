import { useState } from 'react';
import { Loader2, User, Lock } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useAuth } from '@/context/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await login(email, password);
    
    setIsSubmitting(false);
    
    if (result.success) {
      onClose();
      setEmail('');
      setPassword('');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white border border-border max-w-md p-0 overflow-hidden">
        {/* Header */}
        <div className="bg-gold px-6 py-8 text-center">
          <h2 className="font-display text-2xl text-white mb-2">Welcome Back</h2>
          <p className="text-white/80 text-sm">Sign in to your account</p>
        </div>

        {/* Form */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-cream border border-border rounded-xl text-foreground placeholder:text-foreground/30 focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-4 py-3 bg-cream border border-border rounded-xl text-foreground placeholder:text-foreground/30 focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary flex items-center justify-center gap-2 mt-6"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-cream rounded-lg">
            <p className="text-xs text-foreground/50 mb-2 font-label uppercase tracking-wide">Demo Credentials</p>
            <div className="space-y-1 text-sm">
              <p className="text-foreground/70">
                <span className="font-medium">Admin:</span> admin@gmail.com / admin@123
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
