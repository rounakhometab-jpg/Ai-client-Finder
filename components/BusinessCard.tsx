'use client';

import React, { useState } from 'react';
import { Business } from '@/lib/types';
import { useStore } from './StoreContext';
import { 
  Star, 
  MapPin, 
  Phone, 
  Globe, 
  Heart, 
  MessageCircle, 
  Mail, 
  ExternalLink,
  Copy,
  Check,
  Flame,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

interface BusinessCardProps {
  business: Business;
}

export default function BusinessCard({ business }: BusinessCardProps) {
  const { leads, saveLead, removeLead, openModal, showToast } = useStore();
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);

  const isSaved = leads.some(l => l.id === business.id || l.name.toLowerCase() === business.name.toLowerCase());

  const handleToggleSave = () => {
    if (isSaved) {
      removeLead(business.id);
    } else {
      saveLead(business);
    }
  };

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (business.phone) {
      navigator.clipboard.writeText(business.phone);
      setCopiedPhone(true);
      showToast(`Phone number ${business.phone} copied!`, 'info');
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleCopyDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `Name: ${business.name}\nCategory: ${business.category}\nPhone: ${business.phone || 'N/A'}\nAddress: ${business.address}\nWebsite Status: ${business.websiteStatusText}`;
    navigator.clipboard.writeText(text);
    setCopiedDetails(true);
    showToast('Business details copied to clipboard!', 'info');
    setTimeout(() => setCopiedDetails(false), 2000);
  };

  const handleOpenMaps = (e: React.MouseEvent) => {
    e.stopPropagation();
    let mapsUrl = '';
    if (business.latitude && business.longitude) {
      mapsUrl = `https://www.google.com/maps/search/?api=1&query=${business.latitude},${business.longitude}`;
    } else {
      mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.address}`)}`;
    }
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="glass-card glass-card-hover rounded-2xl overflow-hidden border border-purple-500/20 flex flex-col justify-between group"
    >
      <div>
        {/* Image & Header Overlay */}
        <div className="relative h-44 w-full bg-zinc-900 overflow-hidden">
          {business.image ? (
            <img
              src={business.image}
              alt={business.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/40 to-zinc-900">
              <span className="text-4xl font-bold text-purple-400/40">{business.name.charAt(0)}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111119] via-transparent to-black/30" />

          {/* Website Status Tag */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            {!business.hasWebsiteDetected ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/90 text-black shadow-md border border-amber-300">
                <Flame className="w-3.5 h-3.5 fill-current text-orange-950 animate-bounce" />
                POTENTIAL CLIENT
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-emerald-500/80 text-white shadow-md border border-emerald-400/30">
                <Globe className="w-3.5 h-3.5" />
                Website Listed
              </span>
            )}

            {/* Heart Save Button */}
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={handleToggleSave}
              className={`p-2 rounded-full backdrop-blur-md shadow-lg transition-all ${
                isSaved
                  ? 'bg-red-500 text-white shadow-red-500/40 scale-110'
                  : 'bg-black/50 text-zinc-300 hover:text-white hover:bg-black/70'
              }`}
              title={isSaved ? 'Remove lead' : 'Save as lead'}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-white' : ''}`} />
            </motion.button>
          </div>

          {/* Rating Overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {business.rating}
            </span>
            <span className="text-xs font-medium text-zinc-300 backdrop-blur-md bg-black/40 px-2 py-0.5 rounded-md">
              {business.reviewsCount} reviews
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight line-clamp-1 group-hover:text-purple-300 transition-colors">
                {business.name}
              </h3>
              <p className="text-xs font-semibold text-purple-400">{business.category}</p>
            </div>
          </div>

          {/* Language Compliance Callout for Website Status */}
          <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-purple-500/15 text-[11px] text-zinc-300 flex items-start gap-2">
            <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <span>
              {business.hasWebsiteDetected ? (
                <span className="text-emerald-400 font-medium">Website listed in business directory data.</span>
              ) : (
                <span className="text-amber-300 font-medium">Website not detected in available listing data</span>
              )}
            </span>
          </div>

          <div className="space-y-1.5 text-xs text-zinc-300">
            <div className="flex items-center gap-2 text-zinc-400 line-clamp-1">
              <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span className="truncate">{business.address}</span>
            </div>

            {business.phone ? (
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2 font-mono text-zinc-200">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{business.phone}</span>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                  title="Copy Phone"
                >
                  {copiedPhone ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            ) : (
              <div className="text-zinc-500 italic text-[11px] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                Phone number unavailable
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-4 pt-0 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => openModal('whatsapp', business)}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            WhatsApp
          </button>

          <button
            onClick={() => openModal('email', business)}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            Email
          </button>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => openModal('business_details', business)}
            className="flex-1 py-2 px-3 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/50 text-xs font-medium transition-all"
          >
            View Details
          </button>

          <button
            onClick={handleOpenMaps}
            className="p-2 rounded-xl bg-zinc-900/90 hover:bg-purple-900/40 text-purple-300 border border-purple-500/30 transition-all"
            title="View on Google Maps"
          >
            <ExternalLink className="w-4 h-4" />
          </button>

          <button
            onClick={handleCopyDetails}
            className="p-2 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/50 transition-all"
            title="Copy Business Details"
          >
            {copiedDetails ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
