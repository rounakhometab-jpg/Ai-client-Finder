'use client';

import React from 'react';
import { useStore } from './StoreContext';
import { History, Search, Trash2, Clock, MapPin, Building2, Flame, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function SearchHistoryView() {
  const {
    searchHistory,
    deleteSearchHistoryItem,
    clearSearchHistory,
    performSearch,
    setSearchCategory,
    setSearchLocation,
    setActiveTab
  } = useStore();

  const handleSearchAgain = (item: any) => {
    setSearchCategory(item.term);
    setSearchLocation(item.location);
    performSearch({ query: item.term, location: item.location });
    setActiveTab('search');
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-[#111119] to-[#0b0b10]">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <History className="w-6 h-6 text-purple-400" />
            Search History
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Review previous location queries, discovered business counts, and potential lead stats.
          </p>
        </div>

        {searchHistory.length > 0 && (
          <button
            onClick={clearSearchHistory}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 text-xs font-semibold transition-all self-start sm:self-auto"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            Clear Search History
          </button>
        )}
      </div>

      {/* History List */}
      {searchHistory.length > 0 ? (
        <div className="grid gap-4">
          {searchHistory.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-5 rounded-2xl border border-purple-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-purple-400/40 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-white flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-purple-400" />
                    {item.term}
                  </span>
                  <span className="text-xs font-medium text-zinc-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-purple-400" />
                    {item.location}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                    {item.timestamp}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 text-[11px] font-medium">
                    {item.resultsCount} businesses found
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold flex items-center gap-1">
                    <Flame className="w-3 h-3 text-amber-400" />
                    {item.potentialLeadsCount} potential leads
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 self-start md:self-auto">
                <button
                  onClick={() => handleSearchAgain(item)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition-all"
                >
                  <Search className="w-3.5 h-3.5" />
                  Search Again
                </button>

                <button
                  onClick={() => deleteSearchHistoryItem(item.id)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-red-900/40 text-zinc-400 hover:text-red-300 border border-zinc-800 transition-all"
                  title="Delete Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 rounded-3xl border border-purple-500/20 text-center space-y-4 max-w-md mx-auto">
          <History className="w-10 h-10 text-purple-400/50 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Search History Yet</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Your searches for local businesses across cities will be logged here for quick reference and re-running.
          </p>
        </div>
      )}
    </div>
  );
}
