'use client';

import React, { useState } from 'react';
import { useStore } from './StoreContext';
import { Settings, UserCheck, MessageCircle, Mail, Trash2, ShieldCheck, Sparkles, Sliders } from 'lucide-react';

export default function SettingsView() {
  const {
    selectedDeveloper,
    setSelectedDeveloper,
    clearLeads,
    clearSearchHistory,
    leads,
    searchHistory,
    showToast
  } = useStore();

  const [defaultTone, setDefaultTone] = useState<'Professional' | 'Friendly' | 'Short'>('Professional');
  const [animationIntensity, setAnimationIntensity] = useState<'Normal' | 'Reduced'>('Normal');

  return (
    <div className="space-y-8 pb-20 max-w-4xl mx-auto">
      {/* Header */}
      <div className="glass-card p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-[#111119] via-[#0b0b10] to-[#050507]">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 border border-purple-500/30 text-purple-400">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Application Settings</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Configure outreach defaults, developer signatures, and application storage preferences.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 text-xs">
        {/* Developer Preference */}
        <section className="glass-card p-6 rounded-3xl border border-purple-500/20 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-purple-400" />
            Active Developer Profile
          </h3>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { name: 'Rounak Web Dev', phone: '7061559208' },
              { name: 'Vikram Web Dev', phone: '9205295106', email: 'vrwebsitedevelopment@gmail.com' }
            ].map((dev) => {
              const isSelected = selectedDeveloper === dev.name;
              return (
                <button
                  key={dev.name}
                  onClick={() => setSelectedDeveloper(dev.name as any)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-500/10 text-white'
                      : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="font-bold block text-sm">{dev.name}</span>
                  <span className="font-mono text-[11px] text-zinc-400 block mt-1">+91 {dev.phone}</span>
                  {dev.email && <span className="font-mono text-[10px] text-purple-300 block">{dev.email}</span>}
                </button>
              );
            })}
          </div>
        </section>

        {/* Outreach Defaults */}
        <section className="glass-card p-6 rounded-3xl border border-purple-500/20 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-purple-400" />
            Outreach Messaging Defaults
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-zinc-300 font-semibold block">Default Message Tone</label>
              <select
                value={defaultTone}
                onChange={(e) => {
                  setDefaultTone(e.target.value as any);
                  showToast(`Default tone set to ${e.target.value}`, 'info');
                }}
                className="w-full glass-input px-3.5 py-2.5 rounded-xl bg-[#111119] text-white"
              >
                <option value="Professional">Professional</option>
                <option value="Friendly">Friendly</option>
                <option value="Short">Short</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-zinc-300 font-semibold block">Animation Intensity</label>
              <select
                value={animationIntensity}
                onChange={(e) => {
                  setAnimationIntensity(e.target.value as any);
                  showToast(`Animation intensity updated to ${e.target.value}`, 'info');
                }}
                className="w-full glass-input px-3.5 py-2.5 rounded-xl bg-[#111119] text-white"
              >
                <option value="Normal">Normal (High Fidelity Smooth Motion)</option>
                <option value="Reduced">Reduced (Accessibility / Low Power)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Data & Storage Management */}
        <section className="glass-card p-6 rounded-3xl border border-red-500/20 bg-gradient-to-b from-[#111119] to-red-950/10 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 text-red-300">
            <Trash2 className="w-4 h-4 text-red-400" />
            Data & Local Cache Management
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
            <div>
              <span className="font-bold text-white block">Saved Leads Cache</span>
              <span className="text-zinc-400 text-[11px]">Currently storing {leads.length} leads in browser storage.</span>
            </div>

            <button
              onClick={clearLeads}
              disabled={leads.length === 0}
              className="px-4 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 font-bold transition-all disabled:opacity-50"
            >
              Clear Saved Leads
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
            <div>
              <span className="font-bold text-white block">Search History Log</span>
              <span className="text-zinc-400 text-[11px]">Currently holding {searchHistory.length} search queries.</span>
            </div>

            <button
              onClick={clearSearchHistory}
              disabled={searchHistory.length === 0}
              className="px-4 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 font-bold transition-all disabled:opacity-50"
            >
              Clear History Log
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
