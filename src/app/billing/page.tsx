'use client';

import React from 'react';
import { Card, Button } from '@/components/ui';
import { Check, CreditCard, Download, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const plans = [
  { name: 'Starter', price: '$0', description: 'Perfect for side projects.', features: ['3 Projects', 'Up to 5 team members', 'Basic Analytics', 'Community Support'] },
  { name: 'Pro', price: '$49', description: 'Best for growing teams.', features: ['Unlimited Projects', 'Up to 20 team members', 'Advanced Analytics', 'Priority Support', 'Custom Domains'], active: true },
  { name: 'Enterprise', price: 'Custom', description: 'For large organizations.', features: ['Everything in Pro', 'Unlimited team members', 'SSO & Security', 'Dedicated Manager', 'Custom Contracts'] },
];

export default function BillingPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white tracking-tight">Billing & Plans</h1>
        <p className="text-white/40 mt-1">Manage your subscription and view your payment history.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card key={plan.name} className={cn(
            "relative flex flex-col",
            plan.active && "border-blue-600/50 shadow-2xl shadow-blue-600/10"
          )}>
            {plan.active && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full shadow-lg">
                Current Plan
              </div>
            )}
            <h3 className="text-xl font-bold text-white">{plan.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-white">{plan.price}</span>
              {plan.price !== 'Custom' && <span className="text-white/40 text-sm">/mo</span>}
            </div>
            <p className="text-sm text-white/40 mt-2">{plan.description}</p>

            <div className="mt-8 space-y-4 flex-1">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-sm text-white/70">
                  <div className="w-5 h-5 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-400">
                    <Check size={12} />
                  </div>
                  {feature}
                </div>
              ))}
            </div>

            <Button variant={plan.active ? 'primary' : 'outline'} className="mt-8 w-full py-3 font-bold">
              {plan.active ? 'Manage Subscription' : 'Upgrade Now'}
            </Button>
          </Card>
        ))}
      </div>

      <Card className="p-0">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Payment Method</h3>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <CreditCard size={16} /> Update Card
          </Button>
        </div>
        <div className="p-6 flex items-center gap-4">
          <div className="w-12 h-8 bg-white/5 rounded border border-white/10 flex items-center justify-center">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-red-500/80" />
              <div className="w-4 h-4 rounded-full bg-yellow-500/80" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-white">Mastercard ending in 4242</p>
            <p className="text-xs text-white/40 font-medium">Expires 12/26</p>
          </div>
          <div className="ml-auto">
            <span className="text-[10px] font-black text-green-400 uppercase tracking-widest bg-green-400/10 px-2 py-0.5 rounded">Active</span>
          </div>
        </div>
      </Card>

      <Card className="p-0">
        <div className="p-6 border-b border-white/5">
          <h3 className="text-lg font-bold text-white">Invoices</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-white/20 uppercase tracking-widest border-b border-white/5">
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { id: 'INV-2024-001', date: 'Jun 01, 2024', amount: '$49.00', status: 'Paid' },
                { id: 'INV-2024-002', date: 'May 01, 2024', amount: '$49.00', status: 'Paid' },
                { id: 'INV-2024-003', date: 'Apr 01, 2024', amount: '$49.00', status: 'Paid' },
              ].map((invoice) => (
                <tr key={invoice.id} className="text-sm hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 font-bold text-white">{invoice.id}</td>
                  <td className="px-6 py-4 text-white/40">{invoice.date}</td>
                  <td className="px-6 py-4 text-white/80">{invoice.amount}</td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-black text-green-400 uppercase tracking-widest bg-green-400/10 px-2 py-0.5 rounded">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-white/20 hover:text-white transition-colors">
                      <Download size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
