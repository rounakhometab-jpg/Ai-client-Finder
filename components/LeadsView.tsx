'use client';

import React, { useState } from 'react';
import { useStore } from './StoreContext';
import { Lead, LeadStatus } from '@/lib/types';
import { 
  Heart, 
  Search, 
  Download, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Trash2, 
  Edit3, 
  Star, 
  Filter, 
  Check, 
  Clock, 
  Phone,
  Flame,
  FileText,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function LeadsView() {
  const { leads, removeLead, updateLeadStatus, updateLeadNotes, openModal, exportLeadsToCSV, showToast } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [selectedCustomFilter, setSelectedCustomFilter] = useState<string>('all');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotesText, setTempNotesText] = useState('');

  const statusColors: Record<LeadStatus, { bg: string; text: string; border: string }> = {
    'New': { bg: 'bg-purple-500/20', text: 'text-purple-300', border: 'border-purple-500/40' },
    'Contacted': { bg: 'bg-blue-500/20', text: 'text-blue-300', border: 'border-blue-500/40' },
    'Interested': { bg: 'bg-yellow-500/20', text: 'text-yellow-300', border: 'border-yellow-500/40' },
    'Follow-up': { bg: 'bg-orange-500/20', text: 'text-orange-300', border: 'border-orange-500/40' },
    'Won': { bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/40' },
    'Not Interested': { bg: 'bg-red-500/20', text: 'text-red-300', border: 'border-red-500/40' }
  };

  const handleStartEditNotes = (lead: Lead) => {
    setEditingNotesId(lead.id);
    setTempNotesText(lead.notes || '');
  };

  const handleSaveNotes = (id: string) => {
    updateLeadNotes(id, tempNotesText);
    setEditingNotesId(null);
  };

  // Filter leads based on query, status and custom filter
  const filteredLeads = leads.filter(lead => {
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = lead.name.toLowerCase().includes(q);
      const matchCat = lead.category.toLowerCase().includes(q);
      const matchAddr = lead.address.toLowerCase().includes(q);
      const matchNotes = (lead.notes || '').toLowerCase().includes(q);
      if (!matchName && !matchCat && !matchAddr && !matchNotes) return false;
    }

    // Status filter
    if (selectedStatusFilter !== 'all' && lead.leadStatus !== selectedStatusFilter) {
      return false;
    }

    // Custom Filter
    if (selectedCustomFilter === 'not_detected' && lead.hasWebsiteDetected) return false;
    if (selectedCustomFilter === 'website_listed' && !lead.hasWebsiteDetected) return false;
    if (selectedCustomFilter === 'has_phone' && !lead.phone) return false;
    if (selectedCustomFilter === 'no_phone' && lead.phone) return false;
    if (selectedCustomFilter === 'rating_4plus' && lead.rating < 4.0) return false;
    if (selectedCustomFilter === 'rating_45plus' && lead.rating < 4.5) return false;

    return true;
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Header & Export Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-[#111119] to-[#0b0b10]">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Heart className="w-6 h-6 text-pink-400 fill-current" />
            Lead Management Dashboard
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Track saved prospects, update outreach statuses, add call notes, and export to CSV.
          </p>
        </div>

        <button
          onClick={exportLeadsToCSV}
          disabled={leads.length === 0}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          Export Leads (CSV)
        </button>
      </div>

      {/* Filter Controls Bar */}
      <div className="glass-card p-5 rounded-2xl border border-purple-500/20 space-y-4">
        <div className="grid md:grid-cols-3 gap-3">
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads by name, city or notes..."
              className="w-full glass-input px-3.5 py-2 rounded-xl text-xs pl-9 focus:ring-2 focus:ring-purple-500"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
          </div>

          {/* Status Select */}
          <div>
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="w-full glass-input px-3 py-2 rounded-xl text-xs bg-[#111119] text-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Lead Statuses</option>
              <option value="New">🟣 New</option>
              <option value="Contacted">🔵 Contacted</option>
              <option value="Interested">🟡 Interested</option>
              <option value="Follow-up">🟠 Follow-up</option>
              <option value="Won">🟢 Won</option>
              <option value="Not Interested">🔴 Not Interested</option>
            </select>
          </div>

          {/* Custom Filter Select */}
          <div>
            <select
              value={selectedCustomFilter}
              onChange={(e) => setSelectedCustomFilter(e.target.value)}
              className="w-full glass-input px-3 py-2 rounded-xl text-xs bg-[#111119] text-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Attributes</option>
              <option value="not_detected">🔥 Website Not Detected</option>
              <option value="website_listed">🌐 Website Listed</option>
              <option value="has_phone">📞 Has Phone Number</option>
              <option value="no_phone">❌ Phone Unavailable</option>
              <option value="rating_4plus">⭐ 4.0+ Rating</option>
              <option value="rating_45plus">⭐ 4.5+ Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Leads Grid / Table */}
      {filteredLeads.length > 0 ? (
        <div className="grid gap-4">
          {filteredLeads.map((lead) => {
            const statusConfig = statusColors[lead.leadStatus] || statusColors['New'];
            const isEditingNotes = editingNotesId === lead.id;

            return (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card p-5 rounded-2xl border border-purple-500/20 bg-[#111119]/90 space-y-4 hover:border-purple-400/40 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Business Main Info */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg font-bold text-white">{lead.name}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {lead.category}
                      </span>
                      {!lead.hasWebsiteDetected && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          <Flame className="w-3 h-3 text-amber-400" />
                          No Website Detected
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" />
                        {lead.address}
                      </span>
                      {lead.phone && (
                        <span className="flex items-center gap-1 font-mono text-zinc-200">
                          <Phone className="w-3.5 h-3.5 text-emerald-400" />
                          {lead.phone}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-amber-300">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {lead.rating} ({lead.reviewsCount} reviews)
                      </span>
                    </div>
                  </div>

                  {/* Status Dropdown & Actions */}
                  <div className="flex items-center gap-3 self-start md:self-auto">
                    {/* Status Select */}
                    <select
                      value={lead.leadStatus}
                      onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border} focus:outline-none`}
                    >
                      <option value="New">🟣 New</option>
                      <option value="Contacted">🔵 Contacted</option>
                      <option value="Interested">🟡 Interested</option>
                      <option value="Follow-up">🟠 Follow-up</option>
                      <option value="Won">🟢 Won</option>
                      <option value="Not Interested">🔴 Not Interested</option>
                    </select>

                    <button
                      onClick={() => openModal('whatsapp', lead)}
                      className="p-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 transition-all"
                      title="Send WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => openModal('email', lead)}
                      className="p-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 border border-purple-500/30 transition-all"
                      title="Send Email"
                    >
                      <Mail className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => removeLead(lead.id)}
                      className="p-2 rounded-xl bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-500/30 transition-all"
                      title="Delete Lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Notes Section */}
                <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-purple-300 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-purple-400" />
                      Lead Notes
                    </span>
                    {!isEditingNotes && (
                      <button
                        onClick={() => handleStartEditNotes(lead)}
                        className="text-[11px] text-zinc-400 hover:text-purple-300 flex items-center gap-1 font-medium"
                      >
                        <Edit3 className="w-3 h-3" /> Edit Notes
                      </button>
                    )}
                  </div>

                  {isEditingNotes ? (
                    <div className="space-y-2">
                      <textarea
                        value={tempNotesText}
                        onChange={(e) => setTempNotesText(e.target.value)}
                        placeholder="Add call notes e.g., 'Owner interested in mobile app', 'Follow up on Monday'..."
                        rows={2}
                        className="w-full glass-input p-2 rounded-lg text-xs font-sans text-white focus:ring-2 focus:ring-purple-500"
                      />
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          onClick={() => setEditingNotesId(null)}
                          className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-[11px]"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveNotes(lead.id)}
                          className="px-3 py-1 rounded-lg bg-purple-600 text-white text-[11px] font-bold"
                        >
                          Save Notes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-zinc-300 italic">
                      {lead.notes || 'No notes added yet. Click edit to record call history or prospect details.'}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="glass-card p-12 rounded-3xl border border-purple-500/20 text-center space-y-4 max-w-md mx-auto">
          <Heart className="w-10 h-10 text-pink-400/50 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Saved Leads Found</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Search local businesses in the &quot;Find Clients&quot; tab and click the heart icon to save high-potential prospects here.
          </p>
        </div>
      )}
    </div>
  );
}
