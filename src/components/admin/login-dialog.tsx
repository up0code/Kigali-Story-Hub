
"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AdminDashboard } from '@/components/admin/dashboard';
import { cn } from '@/lib/utils';

export function AdminLoginDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      setIsAdmin(true);
      setError('');
    } else {
      setError('Invalid credentials. Use admin/admin123');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn(
        "transition-all duration-300",
        isAdmin 
          ? "max-w-6xl w-[95vw] h-[90vh] p-0 border-none rounded-3xl overflow-hidden" 
          : "sm:max-w-md rounded-2xl"
      )}>
        {isAdmin ? (
          <AdminDashboard onLogout={handleLogout} />
        ) : (
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-headline text-primary">Admin Panel Login</DialogTitle>
              <DialogDescription>
                Access the content management system.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleLogin} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username" 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                  placeholder="admin"
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="••••••••"
                  required 
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-12 font-bold">
                Sign In
              </Button>
              <p className="text-[10px] text-center text-muted-foreground italic">
                Hint: admin / admin123
              </p>
            </form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
