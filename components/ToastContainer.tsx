'use client';

import React from 'react';
import { useStore } from './StoreContext';
import { CheckCircle2, Info, AlertTriangle, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ToastContainer() {
  const { toasts } = useStore();

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let bg = 'bg-zinc-900 border-purple-500/40 text-purple-200';
          let icon = <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />;

          if (toast.type === 'success') {
            bg = 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200 shadow-emerald-500/20';
            icon = <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
          } else if (toast.type === 'warning') {
            bg = 'bg-amber-950/90 border-amber-500/50 text-amber-200 shadow-amber-500/20';
            icon = <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />;
          } else if (toast.type === 'danger') {
            bg = 'bg-red-950/90 border-red-500/50 text-red-200 shadow-red-500/20';
            icon = <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />;
          } else if (toast.type === 'info') {
            bg = 'bg-purple-950/90 border-purple-500/50 text-purple-200 shadow-purple-500/20';
            icon = <Info className="w-4 h-4 text-purple-400 shrink-0" />;
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              className={`pointer-events-auto p-3.5 rounded-2xl border glass-panel backdrop-blur-xl shadow-xl text-xs font-medium flex items-center gap-2.5 ${bg}`}
            >
              {icon}
              <span className="flex-1">{toast.message}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
