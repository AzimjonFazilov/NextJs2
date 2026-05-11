'use client';

import React from 'react';
import { Card } from '@/components/ui';
import { 
  Users, 
  DollarSign, 
  Briefcase, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical
} from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { name: 'Total Revenue', value: '$45,231.89', change: '+20.1%', trend: 'up', icon: DollarSign },
  { name: 'Active Users', value: '+2350', change: '+180.1%', trend: 'up', icon: Users },
  { name: 'Total Projects', value: '124', change: '-4.1%', trend: 'down', icon: Briefcase },
  { name: 'Avg. Response Time', value: '1.2s', change: '+12.5%', trend: 'up', icon: Activity },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back, Alex!</h1>
          <p className="text-white/40 mt-1">Here is what&apos;s happening with your projects today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 transition-all">
            Download Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">
            Create Project
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="relative overflow-hidden group">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon size={24} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg",
                  stat.trend === 'up' ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                )}>
                  {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-white/40 font-medium">{stat.name}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
              </div>
              {/* Decorative background element */}
              <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-blue-600/5 rounded-full blur-2xl group-hover:bg-blue-600/10 transition-colors" />
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-white">Revenue Overview</h3>
              <p className="text-sm text-white/40">Real-time performance metrics</p>
            </div>
            <select className="bg-white/5 border border-white/10 rounded-lg text-xs px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-600/50">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 12 months</option>
            </select>
          </div>
          <div className="h-[300px] w-full flex items-end justify-between gap-2 px-2">
            {[40, 70, 45, 90, 65, 85, 50, 100, 75, 60, 80, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, duration: 1, ease: "easeOut" }}
                className="flex-1 bg-gradient-to-t from-blue-600/20 to-blue-600/60 rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-[#0a0a0b] text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  ${h}k
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-4 px-2 text-[10px] text-white/20 font-medium uppercase tracking-widest">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Recent Activity</h3>
            <button className="text-xs text-blue-400 hover:underline">View all</button>
          </div>
          <div className="space-y-6">
            {[
              { user: 'Sarah Miller', action: 'completed', target: 'Design System', time: '2m ago' },
              { user: 'James Wilson', action: 'started', target: 'API Integration', time: '15m ago' },
              { user: 'Emily Davis', action: 'commented on', target: 'Project X', time: '1h ago' },
              { user: 'Alex Johnson', action: 'joined', target: 'Team Alpha', time: '3h ago' },
              { user: 'Michael Brown', action: 'uploaded', target: 'Assets.zip', time: '5h ago' },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                <div>
                  <p className="text-sm text-white/80">
                    <span className="font-bold text-white">{activity.user}</span> {activity.action} <span className="font-semibold text-blue-400">{activity.target}</span>
                  </p>
                  <p className="text-xs text-white/20 mt-1 font-medium uppercase tracking-wider">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// Helper function that was used in Sidebar but forgot to import here
import { cn } from '@/lib/utils';
