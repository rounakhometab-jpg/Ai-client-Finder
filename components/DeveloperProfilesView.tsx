'use client';

import React from 'react';
import { useStore } from './StoreContext';
import { DEVELOPERS } from '@/lib/types';
import { UserCheck, MessageCircle, Mail, CheckCircle2, Award, Code, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export default function DeveloperProfilesView() {
  const { selectedDeveloper, setSelectedDeveloper, openModal, showToast } = useStore();

  const handleSelectDev = (devName: 'Rounak Web Dev' | 'Vikram Web Dev') => {
    setSelectedDeveloper(devName);
  };

  const handleOpenWhatsAppDirect = (whatsapp: string, devName: string) => {
    const waUrl = `https://wa.me/91${whatsapp}?text=${encodeURIComponent(`Hello ${devName}, I am reaching out regarding a web project.`)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOpenEmailDirect = (email: string) => {
    window.location.href = `mailto:${email}?subject=Web%20Development%20Query`;
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="glass-card p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-[#111119] via-[#0b0b10] to-[#050507]">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 border border-purple-500/30 text-purple-400">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Developer Profiles</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Select your active developer profile for outreach signatures and direct contact.
            </p>
          </div>
        </div>
      </div>

      {/* Developers Cards Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {DEVELOPERS.map((dev) => {
          const isSelected = selectedDeveloper === dev.name;

          return (
            <motion.div
              key={dev.id}
              whileHover={{ y: -4 }}
              className={`glass-card p-6 md:p-8 rounded-3xl border space-y-6 transition-all ${
                isSelected
                  ? 'border-purple-500 bg-gradient-to-b from-[#111119] via-[#0b0b10] to-[#050507] shadow-xl shadow-purple-500/20'
                  : 'border-purple-500/20 bg-[#111119]/80'
              }`}
            >
              {/* Profile Top */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-purple-500/40 shadow-lg">
                    <img src={dev.avatar} alt={dev.name} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      {dev.name}
                      {isSelected && (
                        <span className="p-1 rounded-full bg-purple-500 text-white" title="Active Developer">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-purple-400 font-medium">{dev.title}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleSelectDev(dev.name as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-700'
                  }`}
                >
                  {isSelected ? 'Active' : 'Select'}
                </button>
              </div>

              {/* Bio & Skills */}
              <p className="text-xs text-zinc-300 leading-relaxed">{dev.bio}</p>

              <div className="space-y-2">
                <span className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">Expertise</span>
                <div className="flex flex-wrap gap-1.5">
                  {dev.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[11px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact Information Cards */}
              <div className="space-y-2 text-xs pt-2">
                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <Smartphone className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-zinc-500 block text-[10px] uppercase font-semibold">WhatsApp</span>
                      <span className="font-mono text-white font-bold">+91 {dev.whatsapp}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenWhatsAppDirect(dev.whatsapp, dev.name)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                    WhatsApp
                  </button>
                </div>

                {dev.email && (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-purple-400" />
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase font-semibold">Email</span>
                        <span className="font-mono text-white font-medium text-[11px]">{dev.email}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleOpenEmailDirect(dev.email!)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 text-xs font-bold transition-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-purple-400" />
                      Email
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
