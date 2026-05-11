'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  MessageSquare, 
  Bell, 
  FolderKanban, 
  CheckSquare, 
  Settings, 
  CreditCard, 
  UserCircle,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Analytics', icon: BarChart3, href: '/analytics' },
  { name: 'Users', icon: Users, href: '/users' },
  { name: 'Messages', icon: MessageSquare, href: '/messages' },
  { name: 'Notifications', icon: Bell, href: '/notifications' },
  { name: 'Projects', icon: FolderKanban, href: '/projects' },
  { name: 'Tasks', icon: CheckSquare, href: '/tasks' },
  { name: 'Settings', icon: Settings, href: '/settings' },
  { name: 'Billing', icon: CreditCard, href: '/billing' },
  { name: 'Profile', icon: UserCircle, href: '/profile' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 glass-dark border-r border-white/5 z-50 flex flex-col">
      <div className="p-8">
        <div className="flex items-center gap-3 text-white">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/40">
            <Zap size={24} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight">AntiGravity</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-lg shadow-blue-600/5" 
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={20} className={cn("transition-transform duration-200 group-hover:scale-110", isActive ? "text-blue-400" : "text-white/50 group-hover:text-white")} />
              <span className="font-medium">{item.name}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 shadow-sm shadow-blue-400/50" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-4 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-white text-xs font-semibold opacity-80 uppercase tracking-wider mb-1">Upgrade</p>
            <p className="text-white font-bold mb-3">Go Pro Today</p>
            <button className="w-full py-2 bg-white text-blue-600 rounded-lg text-sm font-bold hover:bg-white/90 transition-all">
              Learn More
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
        </div>
      </div>
    </aside>
  );
};
