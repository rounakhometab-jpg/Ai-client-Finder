'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from './StoreContext';
import { Business, DEVELOPERS } from '@/lib/types';
import { X, MessageCircle, Copy, Check, Sparkles, RefreshCw, Send, UserCheck, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppComposerModal() {
  const { activeModal, closeModal, selectedDeveloper, setSelectedDeveloper, showToast } = useStore();
  const [templateTone, setTemplateTone] = useState<'Professional' | 'Friendly' | 'Short' | 'AI'>('Professional');
  const [messageText, setMessageText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const business: Business | null = activeModal?.type === 'whatsapp' ? activeModal.data : null;
  const currentDev = DEVELOPERS.find(d => d.name === selectedDeveloper) || DEVELOPERS[0];

  const getDefaultMessage = React.useCallback((tone: 'Professional' | 'Friendly' | 'Short') => {
    if (!business) return '';
    const name = business.name;
    const loc = business.city || business.address || 'your local area';
    const devName = currentDev.name;

    if (tone === 'Short') {
      return `Hello ${name} 👋\n\nI’m ${devName}, a web developer and I noticed that a website was not detected in your available business listing.\n\nI can create a modern website for your business.\n\nInterested?\n\n— ${devName}`;
    }

    if (tone === 'Friendly') {
      return `Hello ${name} 👋\n\nI came across your business online and wanted to reach out.\n\nI’m a web developer and I create modern websites for local businesses.\n\nI noticed that a website was not detected in the available listing information.\n\nWould you like to see a quick website idea for your business?\n\nThanks,\n${devName}`;
    }

    return `Hello ${name},\n\nI came across your business while looking for local businesses in ${loc}.\n\nI’m ${devName}, a web developer. I create modern, mobile-friendly websites for businesses.\n\nI noticed that a dedicated website was not detected in the available business listing information.\n\nWould you be interested in seeing a quick website concept for your business?\n\nRegards,\n${devName}`;
  }, [business, currentDev.name]);

  const generateMessageForTone = React.useCallback(async (tone: 'Professional' | 'Friendly' | 'Short' | 'AI') => {
    if (!business) return;

    if (tone === 'AI') {
      setIsGenerating(true);
      try {
        const response = await fetch('/api/outreach', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            businessName: business.name,
            category: business.category,
            location: business.address,
            rating: business.rating,
            developerName: currentDev.name,
            developerWhatsApp: currentDev.whatsapp,
            channel: 'whatsapp',
            tone: 'Professional'
          })
        });
        const data = await response.json();
        if (data.success && data.message) {
          setMessageText(data.message);
        } else {
          setMessageText(getDefaultMessage('Professional'));
        }
      } catch (err) {
        console.error('AI outreach generation error:', err);
        setMessageText(getDefaultMessage('Professional'));
      } finally {
        setIsGenerating(false);
      }
      return;
    }

    setMessageText(getDefaultMessage(tone));
  }, [business, currentDev.name, currentDev.whatsapp, getDefaultMessage]);

  useEffect(() => {
    if (business) {
      const timer = setTimeout(() => {
        generateMessageForTone(templateTone);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [business, selectedDeveloper, templateTone, generateMessageForTone]);

  if (!activeModal || activeModal.type !== 'whatsapp' || !business) {
    return null;
  }

  const cleanPhone = (business.phone || '').replace(/[^0-9]/g, '');

  const handleCopy = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    showToast('WhatsApp message copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenWhatsApp = () => {
    if (!cleanPhone) {
      showToast('No valid phone number for WhatsApp. Copying message instead.', 'warning');
      handleCopy();
      return;
    }

    const encodedText = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with pre-filled message...', 'success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg glass-panel rounded-3xl border border-emerald-500/30 bg-[#0b0b10] shadow-2xl p-6 space-y-5"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">WhatsApp Outreach</h3>
                <p className="text-xs text-zinc-400">Review and edit message before sending</p>
              </div>
            </div>

            <button onClick={closeModal} className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Business & Developer Info */}
          <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs">
            <div>
              <span className="text-zinc-500 block text-[10px] uppercase font-semibold">Recipient</span>
              <span className="font-bold text-white truncate block">{business.name}</span>
              <span className="font-mono text-emerald-400 font-medium block">{business.phone || 'Phone unavailable'}</span>
            </div>

            <div>
              <span className="text-zinc-500 block text-[10px] uppercase font-semibold">Sender Developer</span>
              <div className="flex items-center gap-1 mt-0.5">
                <select
                  value={selectedDeveloper}
                  onChange={(e) => setSelectedDeveloper(e.target.value as any)}
                  className="bg-zinc-950 border border-purple-500/30 text-purple-200 text-xs rounded-lg px-2 py-1 focus:outline-none w-full font-medium"
                >
                  <option value="Rounak Web Dev">Rounak Web Dev</option>
                  <option value="Vikram Web Dev">Vikram Web Dev</option>
                </select>
              </div>
            </div>
          </div>

          {/* Template Selector Tabs */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
              <span>Choose Template Style</span>
              {isGenerating && <span className="text-[10px] text-purple-400 flex items-center gap-1"><RefreshCw className="w-3 h-3 animate-spin" /> Generating AI message...</span>}
            </label>

            <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-medium">
              {(['Professional', 'Friendly', 'Short', 'AI'] as const).map((tone) => (
                <button
                  key={tone}
                  onClick={() => setTemplateTone(tone)}
                  className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all flex items-center justify-center gap-1 ${
                    templateTone === tone
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tone === 'AI' && <Sparkles className="w-3 h-3 text-purple-300" />}
                  {tone}
                </button>
              ))}
            </div>
          </div>

          {/* Editable Message Body */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">Outreach Message Content</label>
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={7}
              className="w-full glass-input p-3.5 rounded-xl text-xs font-sans leading-relaxed resize-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Type or edit your WhatsApp message here..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-bold transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Text'}
            </button>

            <button
              onClick={handleOpenWhatsApp}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Smartphone className="w-4 h-4" />
              Open WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
