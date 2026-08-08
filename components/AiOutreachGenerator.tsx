'use client';

import React, { useState } from 'react';
import { useStore } from './StoreContext';
import { DEVELOPERS } from '@/lib/types';
import { 
  Sparkles, 
  MessageCircle, 
  Mail, 
  Copy, 
  Check, 
  Send, 
  Building2, 
  MapPin, 
  Star, 
  RefreshCw,
  ShieldAlert,
  Smartphone
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AiOutreachGenerator() {
  const { selectedDeveloper, setSelectedDeveloper, showToast } = useStore();

  const [businessName, setBusinessName] = useState('Royal Family Restaurant');
  const [businessType, setBusinessType] = useState('Restaurant');
  const [location, setLocation] = useState('Muzaffarpur, Bihar');
  const [rating, setRating] = useState('4.5');
  const [notes, setNotes] = useState('Focus on online menu and table reservations');
  const [channel, setChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [generatedSubject, setGeneratedSubject] = useState('');
  const [copied, setCopied] = useState(false);

  const currentDev = DEVELOPERS.find(d => d.name === selectedDeveloper) || DEVELOPERS[0];

  const handleGenerate = async (targetChannel: 'whatsapp' | 'email') => {
    setChannel(targetChannel);
    setIsGenerating(true);

    try {
      const response = await fetch('/api/outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName,
          category: businessType,
          location,
          rating: parseFloat(rating) || 4.5,
          developerName: currentDev.name,
          developerWhatsApp: currentDev.whatsapp,
          developerEmail: currentDev.email || 'vrwebsitedevelopment@gmail.com',
          channel: targetChannel,
          notes
        })
      });

      const data = await response.json();
      if (data.success) {
        setGeneratedMessage(data.message);
        if (data.subject) setGeneratedSubject(data.subject);
        showToast('AI Outreach Message generated successfully! ✨', 'success');
      } else {
        showToast('Error generating AI message. Using smart template.', 'warning');
      }
    } catch (err) {
      console.error('AI outreach generation error:', err);
      showToast('Generation failed. Please try again.', 'danger');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    const textToCopy = channel === 'email' ? `Subject: ${generatedSubject}\n\n${generatedMessage}` : generatedMessage;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    showToast('Message copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLaunchApp = () => {
    if (channel === 'whatsapp') {
      const waUrl = `https://wa.me/?text=${encodeURIComponent(generatedMessage)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp with pre-filled message...', 'success');
    } else {
      const mailtoUrl = `mailto:?subject=${encodeURIComponent(generatedSubject)}&body=${encodeURIComponent(generatedMessage)}`;
      window.location.href = mailtoUrl;
      showToast('Opening email client...', 'success');
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="glass-card p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-[#111119] via-[#0b0b10] to-[#050507]">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 border border-purple-500/30 text-purple-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">AI Outreach Generator</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Generate personalized WhatsApp and Email messages powered by Gemini AI.
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Controls */}
        <div className="glass-card p-6 rounded-3xl border border-purple-500/20 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-zinc-800">
            <Building2 className="w-4 h-4 text-purple-400" />
            Target Business Context
          </h3>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="text-zinc-300 font-semibold">Business Name</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full glass-input px-3.5 py-2.5 rounded-xl"
                placeholder="e.g. Royal Family Restaurant"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-zinc-300 font-semibold">Business Category</label>
                <input
                  type="text"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full glass-input px-3.5 py-2.5 rounded-xl"
                  placeholder="e.g. Restaurant"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-300 font-semibold">Rating ⭐</label>
                <input
                  type="text"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="w-full glass-input px-3.5 py-2.5 rounded-xl"
                  placeholder="e.g. 4.5"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-zinc-300 font-semibold">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full glass-input px-3.5 py-2.5 rounded-xl"
                placeholder="e.g. Muzaffarpur, Bihar"
              />
            </div>

            <div className="space-y-1">
              <label className="text-zinc-300 font-semibold">Sender Developer</label>
              <select
                value={selectedDeveloper}
                onChange={(e) => setSelectedDeveloper(e.target.value as any)}
                className="w-full glass-input px-3.5 py-2.5 rounded-xl bg-[#111119] text-white"
              >
                <option value="Rounak Web Dev">Rounak Web Dev (7061559208)</option>
                <option value="Vikram Web Dev">Vikram Web Dev (9205295106)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-zinc-300 font-semibold">Special Selling Angle / Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full glass-input p-3 rounded-xl resize-none"
                placeholder="e.g. Mention mobile menu demo or booking system idea..."
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3">
            <button
              onClick={() => handleGenerate('whatsapp')}
              disabled={isGenerating}
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <MessageCircle className="w-4 h-4" />
              Generate WhatsApp
            </button>

            <button
              onClick={() => handleGenerate('email')}
              disabled={isGenerating}
              className="py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <Mail className="w-4 h-4" />
              Generate Email
            </button>
          </div>
        </div>

        {/* Output Preview */}
        <div className="glass-card p-6 rounded-3xl border border-purple-500/20 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Generated Outreach Output
              </h3>

              <span className="text-xs uppercase font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {channel}
              </span>
            </div>

            {isGenerating ? (
              <div className="py-20 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-purple-400 animate-spin mx-auto" />
                <p className="text-xs text-zinc-300 font-medium">Crafting compliant, personalized message via Gemini...</p>
              </div>
            ) : generatedMessage ? (
              <div className="pt-4 space-y-3">
                {channel === 'email' && (
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
                    <span className="text-zinc-500 block text-[10px] uppercase font-semibold">Subject</span>
                    <span className="font-bold text-white">{generatedSubject}</span>
                  </div>
                )}

                <div className="p-4 rounded-xl bg-zinc-950 border border-purple-500/20 text-xs font-sans whitespace-pre-wrap text-zinc-200 leading-relaxed max-h-[300px] overflow-y-auto">
                  {generatedMessage}
                </div>
              </div>
            ) : (
              <div className="py-20 text-center space-y-2">
                <p className="text-xs text-zinc-500">
                  Click &quot;Generate WhatsApp&quot; or &quot;Generate Email&quot; to synthesize a custom outreach message.
                </p>
              </div>
            )}
          </div>

          {generatedMessage && (
            <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-bold transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Text'}
              </button>

              <button
                onClick={handleLaunchApp}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold text-xs shadow-lg shadow-purple-500/30 transition-all"
              >
                <Smartphone className="w-4 h-4" />
                Open {channel === 'whatsapp' ? 'WhatsApp' : 'Email App'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
