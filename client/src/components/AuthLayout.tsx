import React from 'react';
import bgImage from '@/assets/images/background.png';

/**
 * Layout component to center forms vertically and horizontally using Flexbox
 * Applies the generated background image to the page
 */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="w-full max-w-[450px] glass-card rounded-2xl p-8 animate-in fade-in zoom-in duration-500">
        {children}
      </div>
    </div>
  );
}