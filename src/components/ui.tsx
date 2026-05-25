import React from 'react';
import { motion } from 'motion/react';

export const GlassCard = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className={`bg-black/40 backdrop-blur-lg border border-white/5 rounded-lg overflow-hidden relative ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
    {children}
  </motion.div>
);

export const PrimaryButton = ({ children, onClick, className = '' }: { children: React.ReactNode, onClick?: () => void, className?: string }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`px-8 py-3 bg-[#d4af37] text-black font-bold uppercase text-xs tracking-widest rounded-sm hover:scale-105 transition-transform ${className}`}
  >
    {children}
  </motion.button>
);

export const OutlineButton = ({ children, onClick, className = '', active = false }: { children: React.ReactNode, onClick?: () => void, className?: string, active?: boolean }) => (
  <button
    onClick={onClick}
    className={`px-6 py-2 border font-bold uppercase tracking-widest text-xs transition-colors rounded-sm backdrop-blur-sm
    ${active ? 'border-[#d4af37]/30 text-[#d4af37] bg-white/5' : 'border-white/20 text-white hover:border-[#d4af37]/50 hover:text-white bg-white/5'} ${className}`}
  >
    {children}
  </button>
);

export const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'gold' | 'crimson' }) => {
  const styles = {
    default: 'bg-white/5 text-gray-300 border-white/20',
    gold: 'bg-white/5 text-[#d4af37] border-white/10 italic font-serif',
    crimson: 'bg-red-900/60 text-red-200 border-red-500/30'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border inline-block ${styles[variant]}`}>
      {children}
    </span>
  );
};
