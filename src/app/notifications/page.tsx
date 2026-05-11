'use client';

import React from 'react';
import { Card, Button } from '@/components/ui';
import { mockNotifications } from '@/lib/mock-data';
import { Bell, Check, Trash2, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NotificationsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Notifications</h1>
          <p className="text-white/40 mt-1">Stay updated with your team&apos;s latest activity.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 h-auto">Mark all as read</Button>
          <Button variant="ghost" className="p-2 rounded-lg"><Trash2 size={18} /></Button>
        </div>
      </div>

      <div className="space-y-4">
        {mockNotifications.map((notif) => (
          <Card key={notif.id} className="p-5 flex gap-4 group">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
              notif.type === 'info' ? "bg-blue-500/10 text-blue-400" :
              notif.type === 'success' ? "bg-green-500/10 text-green-400" :
              "bg-yellow-500/10 text-yellow-400"
            )}>
              <Bell size={20} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-white">{notif.title}</h4>
                <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{notif.time}</span>
              </div>
              <p className="text-sm text-white/50 mt-1">{notif.description}</p>
              <div className="flex gap-4 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1">
                  <Check size={14} /> Accept
                </button>
                <button className="text-xs font-bold text-white/30 hover:text-white transition-colors">Dismiss</button>
              </div>
            </div>
            <button className="text-white/10 hover:text-white transition-colors self-start p-1">
              <MoreHorizontal size={18} />
            </button>
          </Card>
        ))}
      </div>
      
      <div className="text-center pt-8">
        <p className="text-white/20 text-sm font-medium italic">No more notifications to show.</p>
      </div>
    </div>
  );
}
