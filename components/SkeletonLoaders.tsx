'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Loader2 } from 'lucide-react';

export function SkeletonBusinessCard() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-purple-500/10 p-0 animate-pulse space-y-4">
      <div className="h-44 w-full bg-zinc-800/60" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-3/4 bg-zinc-800 rounded-md" />
        <div className="h-4 w-1/3 bg-zinc-800/60 rounded-md" />
        <div className="h-8 w-full bg-zinc-800/40 rounded-xl" />
        <div className="h-4 w-1/2 bg-zinc-800/50 rounded-md" />
      </div>
      <div className="p-4 pt-0 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="h-9 bg-zinc-800/80 rounded-xl" />
          <div className="h-9 bg-zinc-800/80 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function SearchLoadingState({ step }: { step: string }) {
  return (
    <div className="glass-card p-10 rounded-3xl border border-purple-500/30 text-center my-8 space-y-6 max-w-lg mx-auto bg-gradient-to-b from-[#111119] to-[#0b0b10]">
      <div className="relative w-16 h-16 mx-auto">
        <div className="absolute inset-0 rounded-2xl bg-purple-600/30 blur-xl animate-pulse" />
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/40">
          <Loader2 className="w-8 h-8 text-white animate-spin" />
        </div>
      </div>

      <div className="space-y-2">
        <motion.h3 
          key={step}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg font-bold text-white flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          {step}
        </motion.h3>
        <p className="text-xs text-zinc-400">Scanning directory data & analyzing website presence...</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-purple-500/20">
        <motion.div 
          className="h-full bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500"
          initial={{ width: '10%' }}
          animate={{ width: step.includes('opportunities') ? '90%' : step.includes('Analyzing') ? '65%' : '35%' }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </div>
  );
}
