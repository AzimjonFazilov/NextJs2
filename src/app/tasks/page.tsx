'use client';

import React, { useState } from 'react';
import { Card, Button } from '@/components/ui';
import { mockTasks, Task } from '@/lib/mock-data';
import { CheckCircle2, Circle, Clock, AlertCircle, Plus, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, status: t.status === 'Done' ? 'Todo' : 'Done' } : t
    ));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Tasks</h1>
          <p className="text-white/40 mt-1">Keep track of your personal and team tasks.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} /> New Task
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Todo', 'In Progress', 'Done'].map((status) => (
          <div key={status} className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.2em] flex items-center gap-2">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  status === 'Todo' ? "bg-white/20" : status === 'In Progress' ? "bg-blue-500" : "bg-green-500"
                )} />
                {status}
              </h3>
              <span className="text-[10px] font-bold text-white/20 bg-white/5 px-2 py-0.5 rounded-full">
                {tasks.filter(t => t.status === status).length}
              </span>
            </div>

            <div className="space-y-3">
              <AnimatePresence>
                {tasks.filter(t => t.status === status).map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <Card className="p-4 group cursor-pointer hover:border-white/20" onClick={() => toggleTask(task.id)}>
                      <div className="flex items-start gap-3">
                        <button className={cn(
                          "mt-1 transition-colors",
                          task.status === 'Done' ? "text-green-500" : "text-white/20 group-hover:text-white/40"
                        )}>
                          {task.status === 'Done' ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                        </button>
                        <div className="flex-1">
                          <p className={cn(
                            "text-sm font-medium transition-all",
                            task.status === 'Done' ? "text-white/20 line-through" : "text-white"
                          )}>
                            {task.title}
                          </p>
                          <div className="flex items-center gap-4 mt-3">
                            <div className={cn(
                              "flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest",
                              task.priority === 'High' ? "text-red-400" : "text-yellow-400"
                            )}>
                              <AlertCircle size={12} />
                              {task.priority}
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-white/20">
                              <Clock size={12} />
                              {task.dueDate}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
