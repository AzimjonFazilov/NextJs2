'use client';

import React from 'react';
import { Card, Button } from '@/components/ui';
import { Mail, MapPin, Link as LinkIcon, Calendar, Twitter, Github, Linkedin, Edit } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="relative">
        <div className="h-48 w-full rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 overflow-hidden relative">
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        </div>
        <div className="absolute -bottom-16 left-8 flex items-end gap-6">
          <div className="w-32 h-32 rounded-3xl border-4 border-[#020617] overflow-hidden bg-white/5 backdrop-blur-xl">
            <img src="https://i.pravatar.cc/150?u=1" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-white tracking-tight">Alex Johnson</h1>
            <p className="text-white/40 font-medium">@alexjohnson • Product Designer</p>
          </div>
        </div>
        <div className="absolute -bottom-12 right-0">
          <Button className="flex items-center gap-2">
            <Edit size={18} /> Edit Profile
          </Button>
        </div>
      </div>

      <div className="pt-20 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-8">
          <Card>
            <h3 className="text-lg font-bold text-white mb-6">About Me</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Passionate product designer and frontend developer with over 8 years of experience building scalable design systems and premium user experiences. 
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-sm text-white/40">
                <MapPin size={16} /> San Francisco, CA
              </div>
              <div className="flex items-center gap-3 text-sm text-white/40">
                <LinkIcon size={16} /> <span className="text-blue-400">alexj.design</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/40">
                <Calendar size={16} /> Joined March 2020
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/5 flex gap-4 justify-center">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 hover:text-white hover:bg-white/10 transition-all">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-bold text-white mb-6">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['Product Design', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'UI/UX', 'Node.js'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-[10px] font-bold text-white/60 uppercase tracking-widest">
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-white">Experience</h3>
              <button className="text-xs text-blue-400 font-bold uppercase tracking-widest hover:underline">View Resume</button>
            </div>
            <div className="space-y-8">
              {[
                { role: 'Senior Product Designer', company: 'AntiGravity Corp', period: '2022 - Present', desc: 'Leading the design system team and overseeing the UX strategy for the main SaaS platform.' },
                { role: 'Product Designer', company: 'Nebula Tech', period: '2019 - 2022', desc: 'Designed the mobile application from scratch and increased user retention by 45%.' },
                { role: 'Junior Designer', company: 'Pixel Studio', period: '2016 - 2019', desc: 'Collaborated with cross-functional teams to deliver high-quality web assets.' },
              ].map((exp, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-px bg-white/5 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                  </div>
                  <div className="pb-8">
                    <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{exp.role}</h4>
                    <p className="text-xs text-white/40 font-bold uppercase tracking-widest mt-1">{exp.company} • {exp.period}</p>
                    <p className="text-sm text-white/60 mt-4 leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-8">
            <Card className="text-center">
              <h4 className="text-3xl font-bold text-white">124</h4>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mt-2">Projects Completed</p>
            </Card>
            <Card className="text-center">
              <h4 className="text-3xl font-bold text-white">1.2k</h4>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mt-2">Team Contributions</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
