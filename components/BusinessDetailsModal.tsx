'use client';

import React, { useState } from 'react';
import { useStore } from './StoreContext';
import { Business } from '@/lib/types';
import { 
  X, 
  MapPin, 
  Phone, 
  Globe, 
  Star, 
  Heart, 
  MessageCircle, 
  Mail, 
  ExternalLink, 
  Copy, 
  Check, 
  Flame, 
  Info,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BusinessDetailsModal() {
  const { activeModal, closeModal, leads, saveLead, removeLead, openModal, showToast } = useStore();
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);

  if (!activeModal || activeModal.type !== 'business_details' || !activeModal.data) {
    return null;
  }

  const business: Business = activeModal.data;
  const isSaved = leads.some(l => l.id === business.id || l.name.toLowerCase() === business.name.toLowerCase());

  const handleToggleSave = () => {
    if (isSaved) {
      removeLead(business.id);
    } else {
      saveLead(business);
    }
  };

  const handleCopyPhone = () => {
    if (business.phone) {
      navigator.clipboard.writeText(business.phone);
      setCopiedPhone(true);
      showToast('Phone number copied!', 'info');
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleCopyDetails = () => {
    const text = `Name: ${business.name}\nCategory: ${business.category}\nPhone: ${business.phone || 'N/A'}\nAddress: ${business.address}\nWebsite Status: ${business.websiteStatusText}`;
    navigator.clipboard.writeText(text);
    setCopiedDetails(true);
    showToast('Business details copied to clipboard!', 'info');
    setTimeout(() => setCopiedDetails(false), 2000);
  };

  const handleOpenMaps = () => {
    let mapsUrl = '';
    if (business.latitude && business.longitude) {
      mapsUrl = `https://www.google.com/maps/search/?api=1&query=${business.latitude},${business.longitude}`;
    } else {
      mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.address}`)}`;
    }
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl border border-purple-500/30 bg-[#0b0b10] shadow-2xl space-y-6"
        >
          {/* Header Image */}
          <div className="relative h-56 w-full bg-zinc-900 rounded-t-3xl overflow-hidden">
            {business.image ? (
              <img src={business.image} alt={business.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-purple-900/40 text-4xl font-bold text-purple-400">
                {business.name.charAt(0)}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-black/20 to-transparent" />

            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 backdrop-blur-md transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Status Pill */}
            <div className="absolute bottom-4 left-4">
              {!business.hasWebsiteDetected ? (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500 text-black shadow-lg">
                  <Flame className="w-4 h-4 fill-current text-orange-950" />
                  POTENTIAL CLIENT OPPORTUNITY
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-lg">
                  <ShieldCheck className="w-4 h-4" />
                  Website Listed
                </span>
              )}
            </div>
          </div>

          {/* Details Body */}
          <div className="px-6 space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">{business.name}</h2>
              <div className="flex items-center gap-3 mt-1.5 text-xs">
                <span className="px-2.5 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                  {business.category}
                </span>
                <div className="flex items-center gap-1 text-amber-300 font-bold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{business.rating}</span>
                  <span className="text-zinc-400 font-normal">({business.reviewsCount} reviews)</span>
                </div>
              </div>
            </div>

            {/* Website Language Compliance Callout */}
            <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-purple-500/20 text-xs text-zinc-300 space-y-1">
              <div className="font-semibold text-purple-300 flex items-center gap-2">
                <Info className="w-4 h-4 text-purple-400" />
                Website Detection Status
              </div>
              <p className="text-zinc-400 leading-relaxed">
                {business.hasWebsiteDetected
                  ? 'A website was detected in the available business directory listing.'
                  : 'Website not detected in available business listing data.'}
              </p>
            </div>

            <div className="space-y-2 text-xs text-zinc-300">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Address</span>
                  <span className="text-zinc-400">{business.address}</span>
                </div>
              </div>

              {business.phone && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <span className="font-semibold text-white block">Phone</span>
                      <span className="font-mono text-zinc-200">{business.phone}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyPhone}
                    className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>

            {/* Actions Bar */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  closeModal();
                  openModal('whatsapp', business);
                }}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Outreach
              </button>

              <button
                onClick={() => {
                  closeModal();
                  openModal('email', business);
                }}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-500/20 transition-all"
              >
                <Mail className="w-4 h-4" />
                Email Outreach
              </button>
            </div>

            <div className="flex items-center gap-3 pt-1 pb-6">
              <button
                onClick={handleOpenMaps}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-purple-200 border border-purple-500/30 text-xs font-semibold transition-all"
              >
                <ExternalLink className="w-4 h-4 text-purple-400" />
                📍 VIEW LOCATION
              </button>

              <button
                onClick={handleToggleSave}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
                  isSaved
                    ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-red-500' : ''}`} />
                {isSaved ? 'Saved as Lead' : 'Save Lead'}
              </button>

              <button
                onClick={handleCopyDetails}
                className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 transition-all"
                title="Copy Details"
              >
                {copiedDetails ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
