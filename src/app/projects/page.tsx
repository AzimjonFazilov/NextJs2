'use client';

import React from 'react';
import { Card, Button } from '@/components/ui';
import { mockProjects } from '@/lib/mock-data';
import { MoreVertical, Plus, Users, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Projects</h1>
          <p className="text-white/40 mt-1">Manage and track your ongoing projects.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} /> New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="flex flex-col h-full group">
              <div className="flex justify-between items-start mb-4">
                <div className={cn(
                  "px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                  project.status === 'In Progress' ? "bg-blue-500/10 text-blue-400" :
                  project.status === 'Completed' ? "bg-green-500/10 text-green-400" :
                  "bg-yellow-500/10 text-yellow-400"
                )}>
                  {project.status}
                </div>
                <button className="text-white/20 hover:text-white transition-colors">
                  <MoreVertical size={18} />
                </button>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{project.name}</h3>
              <p className="text-sm text-white/40 mt-2 line-clamp-2">{project.description}</p>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                  <span className="text-white/40">Progress</span>
                  <span className="text-white">{project.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)] transition-all duration-1000" 
                    style={{ width: `${project.progress}%` }} 
                  />
                </div>
              </div>

              <div className="mt-auto pt-8 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {project.members.map((m, idx) => (
                    <img 
                      key={idx}
                      src={`https://i.pravatar.cc/150?u=${m}`} 
                      alt="" 
                      className="w-8 h-8 rounded-full border-2 border-[#0f172a] hover:scale-110 transition-transform cursor-pointer"
                    />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-white/5 border-2 border-[#0f172a] flex items-center justify-center text-[10px] font-bold text-white/40">
                    +3
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-white/20 text-xs font-bold uppercase tracking-widest">
                  <Calendar size={14} />
                  <span>Jun 24</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
        
        <button className="border-2 border-dashed border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:bg-white/[0.02] hover:border-white/10 transition-all group">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-blue-400 group-hover:scale-110 transition-all">
            <Plus size={24} />
          </div>
          <p className="text-sm font-bold text-white/40 uppercase tracking-widest">Create New Project</p>
        </button>
      </div>
    </div>
  );
}
