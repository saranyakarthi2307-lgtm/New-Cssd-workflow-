import React from 'react';
import { Heart } from 'lucide-react';

interface CreatorMarkProps {
  className?: string;
  variant?: 'footer' | 'badge';
}

export const CreatorMark: React.FC<CreatorMarkProps> = ({ 
  className = '', 
  variant = 'footer' 
}) => {
  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/60 border border-slate-700/50 backdrop-blur-md text-[11px] font-medium text-slate-400 ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span>Crafted by</span>
        <span className="text-cyan-300 font-semibold flex items-center gap-1">
          Karthi True Love <Heart className="w-2.5 h-2.5 text-rose-400 fill-rose-400 inline" />
        </span>
      </div>
    );
  }

  return (
    <div className={`text-center text-xs text-slate-400/90 tracking-wide font-normal ${className}`}>
      <p className="flex items-center justify-center gap-1">
        <span>CSSD Connect Platform</span>
        <span className="text-slate-600">•</span>
        <span className="text-slate-400 font-medium">Karthi True Love</span>
      </p>
    </div>
  );
};
