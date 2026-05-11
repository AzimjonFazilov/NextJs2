'use client';

import React from 'react';
import { Card, Button } from '@/components/ui';
import { User, Bell, Lock, Globe, Shield, Zap } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-white/40 mt-1">Manage your account and application preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-1">
          {[
            { name: 'General', icon: User, active: true },
            { name: 'Notifications', icon: Bell },
            { name: 'Security', icon: Lock },
            { name: 'Integrations', icon: Zap },
            { name: 'Language', icon: Globe },
            { name: 'Privacy', icon: Shield },
          ].map((item) => (
            <button
              key={item.name}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                item.active ? "bg-blue-600/10 text-blue-400" : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={18} />
              {item.name}
            </button>
          ))}
        </div>

        <div className="md:col-span-3 space-y-6">
          <Card>
            <h3 className="text-lg font-bold text-white mb-6">Profile Information</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <img src="https://i.pravatar.cc/150?u=1" alt="" className="w-20 h-20 rounded-2xl border border-white/10" />
                <div className="flex gap-3">
                  <Button size="sm">Change Avatar</Button>
                  <Button variant="outline" size="sm">Remove</Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">First Name</label>
                  <input type="text" defaultValue="Alex" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-600/40" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Last Name</label>
                  <input type="text" defaultValue="Johnson" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-600/40" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Email Address</label>
                <input type="email" defaultValue="alex@example.com" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-600/40" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Bio</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-600/40" defaultValue="Product Designer based in San Francisco. I love building beautiful and functional user interfaces." />
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-bold text-white mb-6">Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div>
                  <p className="text-sm font-bold text-white">Public Profile</p>
                  <p className="text-xs text-white/40">Make your profile visible to everyone.</p>
                </div>
                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-lg" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div>
                  <p className="text-sm font-bold text-white">Email Notifications</p>
                  <p className="text-xs text-white/40">Receive daily updates via email.</p>
                </div>
                <div className="w-12 h-6 bg-white/10 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white/20 rounded-full shadow-lg" />
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="ghost">Cancel</Button>
            <Button>Save Settings</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';
