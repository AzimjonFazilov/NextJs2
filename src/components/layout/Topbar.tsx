'use client';

import React from 'react';
import { Search, Bell, Menu, User } from 'lucide-react';
import { Button } from '@/components/ui';

export const Topbar = () => {
  return (
    <header className="fixed top-0 left-64 right-0 h-20 glass-dark border-b border-white/5 z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-blue-400 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search dashboard..." 
            className="w-full bg-white/5 border border-white/5 rounded-xl py-2.5 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600/40 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Button variant="ghost" className="p-2.5 rounded-xl relative group">
            <Bell size={20} className="text-white/60 group-hover:text-white transition-colors" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0a0a0b]" />
          </Button>
        </div>
        
        <div className="h-8 w-px bg-white/10 mx-2" />
        
        <div className="flex items-center gap-3 pl-2 group cursor-pointer">
          <div className="text-right">
            <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">Alex Johnson</p>
            <p className="text-xs text-white/40">Super Admin</p>
          </div>
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 group-hover:border-blue-600/50 transition-all duration-300 shadow-lg">
            <img src="https://i.pravatar.cc/150?u=1" alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};
