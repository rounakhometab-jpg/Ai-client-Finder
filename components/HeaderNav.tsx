'use client';

import React from 'react';
import { useStore, TabType } from './StoreContext';
import { 
  Building2, 
  Search, 
  Heart, 
  History, 
  Sparkles, 
  UserCheck, 
  Settings, 
  Home,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

export default function HeaderNav() {
  const { activeTab, setActiveTab, leads, searchHistory } = useStore();

  const desktopNavs: { id: TabType; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-4 h-4" /> },
    { id: 'search', label: 'Find Clients', icon: <Search className="w-4 h-4" /> },
    { id: 'leads', label: 'Leads', icon: <Heart className="w-4 h-4" />, badge: leads.length },
    { id: 'history', label: 'History', icon: <History className="w-4 h-4" />, badge: searchHistory.length },
    { id: 'ai_generator', label: 'AI Outreach', icon: <Sparkles className="w-4 h-4 text-purple-400" /> },
    { id: 'profiles', label: 'Developers', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const mobileNavs: { id: TabType; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'search', label: 'Search', icon: <Search className="w-5 h-5" /> },
    { id: 'leads', label: 'Leads', icon: <Heart className="w-5 h-5" />, badge: leads.length },
    { id: 'history', label: 'History', icon: <History className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Top Header - Desktop & Mobile Header Bar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-purple-500/20 bg-[#050507]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-violet-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform duration-200">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white font-sans">
                  AI Client Finder
                </span>
                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono font-medium">
                  PRO
                </span>
              </div>
              <p className="text-xs text-zinc-400 hidden sm:block">Client Discovery & Outreach Platform</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0b0b10]/90 p-1 rounded-2xl border border-purple-500/15">
            {desktopNavs.map((nav) => {
              const isActive = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => setActiveTab(nav.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabGlow"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-violet-600/80 rounded-xl shadow-md shadow-purple-500/30"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {nav.icon}
                    {nav.label}
                    {nav.badge !== undefined && nav.badge > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-purple-500/30 text-purple-200 border border-purple-400/40">
                        {nav.badge}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* System Ready Badge & Actions */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>● System Ready</span>
            </div>

            <button
              onClick={() => setActiveTab('ai_generator')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-200 text-xs font-medium transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              AI Outreach
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-purple-500/20 bg-[#050507]/95 backdrop-blur-xl pb-safe">
        <div className="grid grid-cols-5 h-16 items-center px-1">
          {mobileNavs.map((nav) => {
            const isActive = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => setActiveTab(nav.id)}
                className={`relative flex flex-col items-center justify-center h-full py-1 transition-all duration-200 ${
                  isActive ? 'text-purple-400' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobileActiveTabGlow"
                    className="absolute -top-0.5 w-8 h-1 bg-gradient-to-r from-purple-500 to-accent rounded-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <div className="relative">
                  {nav.icon}
                  {nav.badge !== undefined && nav.badge > 0 && (
                    <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 flex items-center justify-center rounded-full text-[9px] font-bold bg-purple-600 text-white border border-purple-400">
                      {nav.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] mt-1 font-medium tracking-tight">
                  {nav.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
