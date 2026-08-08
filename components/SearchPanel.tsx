'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from './StoreContext';
import { WebsiteStatusFilter } from '@/lib/types';
import BusinessCard from './BusinessCard';
import { SkeletonBusinessCard, SearchLoadingState } from './SkeletonLoaders';
import { 
  Search, 
  MapPin, 
  Building2, 
  Star, 
  Globe, 
  Flame, 
  Filter, 
  SlidersHorizontal,
  RefreshCw,
  Info,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SearchPanel() {
  const {
    searchLocation,
    setSearchLocation,
    searchCategory,
    setSearchCategory,
    searchRating,
    setSearchRating,
    searchWebsiteStatus,
    setSearchWebsiteStatus,
    searchResults,
    isSearching,
    searchStep,
    totalResults,
    potentialLeadsCount,
    performSearch
  } = useStore();

  const [activeFilterTab, setActiveFilterTab] = useState<'all' | 'potential' | 'has_website'>('all');
  const [searchQueryFilter, setSearchQueryFilter] = useState('');

  // Auto perform initial search if searchResults is empty
  useEffect(() => {
    if (searchResults.length === 0 && !isSearching) {
      performSearch();
    }
  }, [isSearching, performSearch, searchResults.length]);

  const locationPresets = ['Muzaffarpur, Bihar', 'Patna, Bihar', 'Delhi', 'Mumbai'];
  const categoryPresets = ['Restaurant', 'Salon', 'Gym', 'Hotel', 'Clinic'];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  // Filter search results locally if local filter tabs or text search are used
  const filteredResults = searchResults.filter(business => {
    // Local tab filter
    if (activeFilterTab === 'potential' && business.hasWebsiteDetected) return false;
    if (activeFilterTab === 'has_website' && !business.hasWebsiteDetected) return false;

    // Search query filter
    if (searchQueryFilter.trim()) {
      const query = searchQueryFilter.toLowerCase();
      return (
        business.name.toLowerCase().includes(query) ||
        business.category.toLowerCase().includes(query) ||
        business.address.toLowerCase().includes(query)
      );
    }

    return true;
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Premium Large Search Form */}
      <section className="glass-card p-6 md:p-8 rounded-3xl border border-purple-500/30 bg-gradient-to-b from-[#111119] via-[#0b0b10] to-[#050507] space-y-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
              <Search className="w-5 h-5 text-purple-400" />
              Find Local Business Opportunities
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Search by location and category to discover potential website prospects.
            </p>
          </div>

          <span className="text-xs font-mono text-purple-300 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 hidden sm:inline-block">
            Location-Based Discovery
          </span>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Location Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                Location
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  placeholder="Enter city, area or location"
                  className="w-full glass-input px-4 py-3 rounded-xl text-sm pl-10 focus:ring-2 focus:ring-purple-500"
                />
                <MapPin className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
              </div>
              {/* Location Example Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[10px] text-zinc-500 py-0.5">Examples:</span>
                {locationPresets.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setSearchLocation(loc)}
                    className="text-[11px] px-2 py-0.5 rounded-lg bg-zinc-900 hover:bg-purple-900/50 text-zinc-300 hover:text-purple-200 border border-purple-500/15 transition-all"
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            {/* Business Type / Category Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5 text-purple-400" />
                Business Type
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  placeholder="Restaurant, Salon, Gym, Hotel, Clinic..."
                  className="w-full glass-input px-4 py-3 rounded-xl text-sm pl-10 focus:ring-2 focus:ring-purple-500"
                />
                <Building2 className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
              </div>
              {/* Category Example Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[10px] text-zinc-500 py-0.5">Presets:</span>
                {categoryPresets.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSearchCategory(cat)}
                    className="text-[11px] px-2 py-0.5 rounded-lg bg-zinc-900 hover:bg-purple-900/50 text-zinc-300 hover:text-purple-200 border border-purple-500/15 transition-all"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {/* Rating Filter */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" /> Minimum Rating
              </label>
              <select
                value={searchRating}
                onChange={(e) => setSearchRating(e.target.value)}
                className="w-full glass-input px-3 py-2.5 rounded-xl text-xs bg-[#111119] text-white focus:ring-2 focus:ring-purple-500"
              >
                <option value="any">Any Rating</option>
                <option value="3+">3.0+ Stars</option>
                <option value="4+">4.0+ Stars</option>
                <option value="4.5+">4.5+ Stars</option>
              </select>
            </div>

            {/* Website Status Filter */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-purple-400" /> Website Detection Status
              </label>
              <select
                value={searchWebsiteStatus}
                onChange={(e) => setSearchWebsiteStatus(e.target.value as WebsiteStatusFilter)}
                className="w-full glass-input px-3 py-2.5 rounded-xl text-xs bg-[#111119] text-white focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All Businesses</option>
                <option value="not_detected">🔥 Website Not Detected</option>
                <option value="listed">🌐 Website Listed</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="col-span-2 md:col-span-1 flex items-end">
              <button
                type="submit"
                disabled={isSearching}
                className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.98] transition-all disabled:opacity-50"
              >
                <Search className="w-4 h-4" />
                <span>FIND CLIENTS</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Results Section Header */}
      {isSearching ? (
        <SearchLoadingState step={searchStep} />
      ) : (
        <div className="space-y-6">
          {/* Results Summary Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-4 rounded-2xl border border-purple-500/20">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Business Results</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30">
                  {filteredResults.length} shown
                </span>
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Location: <span className="text-zinc-200 font-medium">{searchLocation}</span> | Category: <span className="text-zinc-200 font-medium">{searchCategory}</span>
              </p>
            </div>

            {/* Result Filter Tabs */}
            <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-xl border border-purple-500/15">
              <button
                onClick={() => setActiveFilterTab('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeFilterTab === 'all'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                All ({searchResults.length})
              </button>

              <button
                onClick={() => setActiveFilterTab('potential')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  activeFilterTab === 'potential'
                    ? 'bg-amber-500 text-black shadow-md'
                    : 'text-amber-400 hover:text-amber-300'
                }`}
              >
                <Flame className="w-3.5 h-3.5 fill-current" />
                No Website Detected ({potentialLeadsCount})
              </button>

              <button
                onClick={() => setActiveFilterTab('has_website')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeFilterTab === 'has_website'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Website Listed ({totalResults - potentialLeadsCount})
              </button>
            </div>
          </div>

          {/* Business Cards Grid */}
          {filteredResults.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResults.map((business) => (
                <BusinessCard key={business.id} business={business} />
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 rounded-3xl border border-purple-500/20 text-center space-y-4 max-w-md mx-auto my-8">
              <div className="p-4 w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 mx-auto flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-white">No Potential Clients Found</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Try searching another location (e.g., Patna, Delhi, Mumbai) or selecting a different business category (e.g., Salon, Gym, Hotel).
              </p>
              <button
                onClick={() => performSearch()}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
