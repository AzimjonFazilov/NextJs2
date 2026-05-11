'use client';

import React from 'react';
import { Card } from '@/components/ui';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpRight, Target, Zap, Globe, PieChart } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Performance Analytics</h1>
        <p className="text-white/40 mt-1">Deep dive into your system performance and user engagement.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Conversion Rate', value: '4.8%', icon: Target, color: 'text-blue-400' },
          { label: 'Avg. Session', value: '12m 45s', icon: Zap, color: 'text-yellow-400' },
          { label: 'Bounce Rate', value: '24.2%', icon: Globe, color: 'text-green-400' },
        ].map((stat, i) => (
          <Card key={i} className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-white/40 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white mt-0.5">{stat.value}</h3>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white">Traffic Sources</h3>
            <PieChart size={20} className="text-white/20" />
          </div>
          <div className="flex-1 flex items-center justify-center relative">
            <div className="w-48 h-48 rounded-full border-[12px] border-white/5 relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-[12px] border-blue-500 border-t-transparent rotate-45" />
              <div className="absolute inset-0 rounded-full border-[12px] border-indigo-500 border-l-transparent border-b-transparent -rotate-12" />
              <div className="text-center">
                <p className="text-2xl font-bold text-white">84%</p>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Organic</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <p className="text-xs text-white/60">Search</p>
              </div>
              <p className="text-sm font-bold">45%</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <p className="text-xs text-white/60">Social</p>
              </div>
              <p className="text-sm font-bold">32%</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-white/20" />
                <p className="text-xs text-white/60">Other</p>
              </div>
              <p className="text-sm font-bold">23%</p>
            </div>
          </div>
        </Card>

        <Card className="h-[400px]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white">Engagement Trends</h3>
            <TrendingUp size={20} className="text-white/20" />
          </div>
          <div className="space-y-6">
            {[
              { label: 'Direct Traffic', value: 85, color: 'bg-blue-500' },
              { label: 'Referral', value: 62, color: 'bg-indigo-500' },
              { label: 'Social Media', value: 48, color: 'bg-purple-500' },
              { label: 'Email Campaigns', value: 35, color: 'bg-pink-500' },
              { label: 'Paid Search', value: 20, color: 'bg-blue-400' },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-white/60">{item.label}</span>
                  <span className="text-white">{item.value}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ delay: i * 0.1, duration: 1 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
