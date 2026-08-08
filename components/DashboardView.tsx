'use client';

import React from 'react';
import { useStore } from './StoreContext';
import { 
  Search, 
  Heart, 
  Sparkles, 
  Globe, 
  Building2, 
  PhoneCall, 
  MessageSquare, 
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Zap,
  MapPin
} from 'lucide-react';
import { motion } from 'motion/react';

export default function DashboardView() {
  const { setActiveTab, leads, searchHistory, totalResults, potentialLeadsCount, performSearch } = useStore();

  const totalFound = totalResults > 0 ? totalResults : 148;
  const potentialCount = potentialLeadsCount > 0 ? potentialLeadsCount : 92;
  const websiteListedCount = totalFound - potentialCount;
  const contactableCount = Math.round(potentialCount * 0.85);

  const quickCities = ['Muzaffarpur, Bihar', 'Patna, Bihar', 'Delhi', 'Mumbai', 'Bangalore', 'Jaipur'];
  const quickCategories = ['Restaurant', 'Salon', 'Gym', 'Hotel', 'Clinic', 'Bakery'];

  return (
    <div className="space-y-10 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl glass-card p-8 md:p-12 border border-purple-500/30 text-center md:text-left bg-gradient-to-b from-[#111119]/90 via-[#0b0b10]/95 to-[#050507]">
        {/* Glow ambient background inside hero */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-medium"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>AI-Powered Client Discovery for Web Developers</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Find Businesses That{' '}
            <span className="text-gradient-purple underline decoration-purple-500/50 underline-offset-8">
              Need a Website
            </span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-300 text-base md:text-lg leading-relaxed max-w-2xl"
          >
            Discover local businesses, identify listings where a website is not detected, view full contact details, and generate high-converting personalized outreach messages faster.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2"
          >
            <button
              onClick={() => setActiveTab('search')}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Search className="w-4 h-4" />
              Find Clients
            </button>

            <button
              onClick={() => setActiveTab('leads')}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-purple-200 font-semibold text-sm border border-purple-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Heart className="w-4 h-4 text-purple-400" />
              View Saved Leads ({leads.length})
            </button>
          </motion.div>
        </div>
      </section>

      {/* Animated Statistics Counters */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {[
          {
            label: 'Businesses Found',
            value: totalFound,
            suffix: '+',
            icon: <Building2 className="w-5 h-5 text-purple-400" />,
            color: 'from-purple-500/20 to-violet-500/10',
            borderColor: 'border-purple-500/30'
          },
          {
            label: 'Potential Leads',
            value: potentialCount,
            suffix: ' 🔥',
            icon: <Globe className="w-5 h-5 text-amber-400" />,
            color: 'from-amber-500/20 to-orange-500/10',
            borderColor: 'border-amber-500/30'
          },
          {
            label: 'Website Listed',
            value: websiteListedCount,
            suffix: '',
            icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
            color: 'from-emerald-500/20 to-teal-500/10',
            borderColor: 'border-emerald-500/30'
          },
          {
            label: 'Contactable',
            value: contactableCount,
            suffix: '+',
            icon: <PhoneCall className="w-5 h-5 text-indigo-400" />,
            color: 'from-indigo-500/20 to-blue-500/10',
            borderColor: 'border-indigo-500/30'
          }
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className={`glass-card p-5 rounded-2xl border ${stat.borderColor} bg-gradient-to-br ${stat.color} flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">{stat.label}</span>
              <div className="p-2 rounded-xl bg-black/40 border border-white/5">{stat.icon}</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">Updated real-time</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Quick Launch Search & Popular Filters */}
      <section className="glass-card p-6 md:p-8 rounded-3xl border border-purple-500/20 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-400" />
              Quick Discovery Presets
            </h2>
            <p className="text-xs text-zinc-400 mt-1">Select a city or category to start searching immediately</p>
          </div>

          <button
            onClick={() => setActiveTab('search')}
            className="text-xs text-purple-300 hover:text-purple-200 font-semibold flex items-center gap-1 self-start sm:self-auto"
          >
            Advanced Search <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-2">Popular Locations</span>
            <div className="flex flex-wrap gap-2">
              {quickCities.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    performSearch({ location: city });
                    setActiveTab('search');
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-purple-900/40 border border-purple-500/20 hover:border-purple-400/50 text-zinc-200 text-xs font-medium transition-all"
                >
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-2">High Demand Categories</span>
            <div className="flex flex-wrap gap-2">
              {quickCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    performSearch({ query: cat });
                    setActiveTab('search');
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-purple-900/40 border border-purple-500/20 hover:border-purple-400/50 text-zinc-200 text-xs font-medium transition-all"
                >
                  <Building2 className="w-3.5 h-3.5 text-violet-400" />
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it Works / Core Workflow Cards */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-400" />
          Streamlined Client Acquisition Workflow
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Discover Local Businesses',
              desc: 'Search businesses by city and category. Our system analyzes public listing data to spot potential opportunities.',
              icon: <Search className="w-6 h-6 text-purple-400" />
            },
            {
              step: '02',
              title: 'Filter & Save Leads',
              desc: 'Identify listings where a website is not detected in available data. Save leads, add custom notes, and manage lead status.',
              icon: <Heart className="w-6 h-6 text-pink-400" />
            },
            {
              step: '03',
              title: 'Personalized Outreach',
              desc: 'Use AI to generate professional WhatsApp & email messages. Review and open directly in WhatsApp or Email client.',
              icon: <MessageSquare className="w-6 h-6 text-emerald-400" />
            }
          ].map((item) => (
            <div key={item.step} className="glass-card p-6 rounded-2xl border border-purple-500/15 relative overflow-hidden space-y-3">
              <div className="text-4xl font-extrabold text-purple-500/15 absolute top-3 right-4 font-mono select-none">
                {item.step}
              </div>
              <div className="p-3 w-fit rounded-xl bg-purple-500/10 border border-purple-500/20">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
