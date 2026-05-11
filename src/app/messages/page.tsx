'use client';

import React from 'react';
import { Card, Button } from '@/components/ui';
import { mockMessages } from '@/lib/mock-data';
import { Send, Phone, Video, Info, Search } from 'lucide-react';

export default function MessagesPage() {
  return (
    <div className="h-[calc(100vh-160px)] flex gap-6">
      <Card className="w-80 flex flex-col p-0 overflow-hidden">
        <div className="p-4 border-b border-white/5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full bg-white/5 border border-white/5 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {mockMessages.map((msg) => (
            <div key={msg.id} className="p-4 border-b border-white/5 hover:bg-white/[0.02] cursor-pointer transition-colors relative group">
              <div className="flex gap-3">
                <img src={`https://i.pravatar.cc/150?u=${msg.id}`} alt="" className="w-10 h-10 rounded-xl" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold text-white truncate">{msg.user}</p>
                    <span className="text-[10px] text-white/20 uppercase tracking-tighter">{msg.time}</span>
                  </div>
                  <p className="text-xs text-white/40 truncate mt-0.5">{msg.text}</p>
                </div>
              </div>
              {msg.unread && (
                <div className="absolute right-4 bottom-4 w-2 h-2 bg-blue-500 rounded-full" />
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex-1 flex flex-col p-0 overflow-hidden">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?u=1" alt="" className="w-10 h-10 rounded-xl" />
            <div>
              <p className="text-sm font-bold text-white">Alex Johnson</p>
              <p className="text-xs text-green-400 font-medium">Online</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" className="p-2"><Phone size={18} /></Button>
            <Button variant="ghost" className="p-2"><Video size={18} /></Button>
            <Button variant="ghost" className="p-2"><Info size={18} /></Button>
          </div>
        </div>

        <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-black/20">
          <div className="flex justify-center">
            <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] bg-white/5 px-3 py-1 rounded-full">Today</span>
          </div>
          <div className="flex gap-4">
            <img src="https://i.pravatar.cc/150?u=1" alt="" className="w-8 h-8 rounded-lg mt-auto" />
            <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-bl-none max-w-[70%]">
              <p className="text-sm text-white/80">Hey, did you see the latest designs for the dashboard?</p>
              <p className="text-[10px] text-white/20 mt-2 font-bold uppercase">10:30 AM</p>
            </div>
          </div>
          <div className="flex gap-4 justify-end">
            <div className="bg-blue-600 p-4 rounded-2xl rounded-br-none max-w-[70%] shadow-lg shadow-blue-600/20">
              <p className="text-sm text-white">Yes! They look amazing. The glassmorphism effect is really standing out.</p>
              <p className="text-[10px] text-white/60 mt-2 font-bold uppercase">10:32 AM</p>
            </div>
          </div>
          <div className="flex gap-4">
            <img src="https://i.pravatar.cc/150?u=1" alt="" className="w-8 h-8 rounded-lg mt-auto" />
            <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-bl-none max-w-[70%]">
              <p className="text-sm text-white/80">Great! Let&apos;s present it to the client tomorrow.</p>
              <p className="text-[10px] text-white/20 mt-2 font-bold uppercase">10:35 AM</p>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-white/5">
          <div className="flex gap-4">
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="flex-1 bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-600/40"
            />
            <Button className="w-12 h-12 p-0 flex items-center justify-center">
              <Send size={18} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
