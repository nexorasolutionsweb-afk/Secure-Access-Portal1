import React, { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { getSession, clearSession } from '@/lib/storage';
import { LogOut, User } from 'lucide-react';
import logoImage from '@/assets/images/logo.png';

export default function Welcome() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setLocation('/login');
    } else {
      setUser(session);
    }
  }, [setLocation]);

  const handleLogout = () => {
    // Clear session and redirect to login page
    clearSession();
    setLocation('/login');
  };

  if (!user) return null;

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 transition-colors duration-1000"
      style={{ backgroundColor: user.color || '#0f172a' }} // Apply selected favorite color as page background
    >
      <div className="w-full max-w-[450px] glass-card rounded-2xl p-8 animate-in slide-in-from-bottom-8 duration-700 text-center">
        
        <img src={logoImage} alt="Logo" className="w-12 h-12 mx-auto mb-6 object-contain opacity-80" />

        <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white/30 shadow-xl bg-black/20 flex items-center justify-center">
          {user.profileImage ? (
            <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <User className="w-12 h-12 text-white/50" />
          )}
        </div>

        <h1 className="text-3xl font-bold text-white tracking-wide mb-2">
          Welcome, {user.fullName}
        </h1>
        
        <div className="inline-block px-4 py-1.5 rounded-full bg-black/20 border border-white/10 text-white/90 text-sm font-medium mb-8">
          Your username is: {user.username}
        </div>

        <div className="grid grid-cols-2 gap-4 text-left mb-8">
          <div className="glass-input rounded-xl p-4">
            <div className="text-xs text-white/50 mb-1 uppercase tracking-wider">Email</div>
            <div className="text-sm text-white truncate" title={user.email}>{user.email}</div>
          </div>
          <div className="glass-input rounded-xl p-4">
            <div className="text-xs text-white/50 mb-1 uppercase tracking-wider">User ID</div>
            <div className="text-sm text-white font-mono">{user.userId}</div>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="glass-button w-full rounded-lg py-3 font-semibold text-white flex items-center justify-center gap-2 hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-100 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>

      </div>
    </div>
  );
}