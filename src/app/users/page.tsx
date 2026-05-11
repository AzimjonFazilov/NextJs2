'use client';

import React, { useState } from 'react';
import { Card, Button } from '@/components/ui';
import { mockUsers, User } from '@/lib/mock-data';
import { Plus, Search, Filter, MoreHorizontal, Edit2, Trash2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<Partial<User> | null>(null);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) || 
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const handleSave = () => {
    if (currentUser?.id) {
      setUsers(users.map(u => u.id === currentUser.id ? (currentUser as User) : u));
    } else {
      const newUser = {
        ...currentUser,
        id: Math.random().toString(36).substr(2, 9),
        status: 'active',
        avatar: `https://i.pravatar.cc/150?u=${users.length + 1}`
      } as User;
      setUsers([...users, newUser]);
    }
    setIsModalOpen(false);
    setCurrentUser(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Users Management</h1>
          <p className="text-white/40 mt-1">Manage your team members and their access levels.</p>
        </div>
        <Button onClick={() => { setCurrentUser({}); setIsModalOpen(true); }} className="flex items-center gap-2">
          <Plus size={18} /> Add User
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-blue-400 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search users..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/5 rounded-xl py-2 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={18} /> Filters
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-white/40 text-xs font-bold uppercase tracking-widest">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {filteredUsers.map((user) => (
                  <motion.tr 
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={user.avatar} alt="" className="w-10 h-10 rounded-xl border border-white/10" />
                        <div>
                          <p className="text-sm font-bold text-white">{user.name}</p>
                          <p className="text-xs text-white/40">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-white/80">{user.role}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                        user.status === 'active' ? "bg-green-500/10 text-green-400" : 
                        user.status === 'pending' ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"
                      )}>
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          user.status === 'active' ? "bg-green-400" : 
                          user.status === 'pending' ? "bg-yellow-400" : "bg-red-400"
                        )} />
                        {user.status}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          className="p-2 h-auto rounded-lg text-white/40 hover:text-white"
                          onClick={() => { setCurrentUser(user); setIsModalOpen(true); }}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          className="p-2 h-auto rounded-lg text-white/40 hover:text-red-400"
                          onClick={() => handleDelete(user.id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>

      {/* CRUD Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md glass-dark rounded-3xl p-8 border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white">{currentUser?.id ? 'Edit User' : 'Add New User'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-white/40 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    value={currentUser?.name || ''}
                    onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    value={currentUser?.email || ''}
                    onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                    placeholder="name@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Role</label>
                  <select 
                    value={currentUser?.role || 'Viewer'}
                    onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                  >
                    <option value="Admin" className="bg-[#0f172a]">Admin</option>
                    <option value="Editor" className="bg-[#0f172a]">Editor</option>
                    <option value="Designer" className="bg-[#0f172a]">Designer</option>
                    <option value="Developer" className="bg-[#0f172a]">Developer</option>
                    <option value="Viewer" className="bg-[#0f172a]">Viewer</option>
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button variant="outline" className="flex-1 py-3" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                  <Button className="flex-1 py-3" onClick={handleSave}>Save Changes</Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
