'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from './StoreContext';
import { Business, DEVELOPERS } from '@/lib/types';
import { X, Mail, Copy, Check, Send, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function EmailComposerModal() {
  const { activeModal, closeModal, selectedDeveloper, setSelectedDeveloper, showToast } = useStore();
  const [subject, setSubject] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const business: Business | null = activeModal?.type === 'email' ? activeModal.data : null;
  const currentDev = DEVELOPERS.find(d => d.name === selectedDeveloper) || DEVELOPERS[0];

  const getDefaultEmailBody = React.useCallback(() => {
    if (!business) return '';
    const name = business.name;
    const devName = currentDev.name;
    const devWhatsApp = currentDev.whatsapp;
    const devEmail = currentDev.email || 'vrwebsitedevelopment@gmail.com';

    return `Hello ${name},

I’m ${devName}, a freelance web developer.

I came across your business and wanted to reach out regarding a possible website for your business.

I create modern, responsive and mobile-friendly websites designed to help businesses improve their online presence.

I noticed that a website was not detected in the available business listing information.

If you're interested, I’d be happy to create a quick website concept for your business.

Regards,

${devName}

WhatsApp: ${devWhatsApp}
Email: ${devEmail}`;
  }, [business, currentDev.email, currentDev.name, currentDev.whatsapp]);

  const generateEmailContent = React.useCallback(async () => {
    if (!business) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: business.name,
          category: business.category,
          location: business.address,
          developerName: currentDev.name,
          developerWhatsApp: currentDev.whatsapp,
          developerEmail: currentDev.email || 'vrwebsitedevelopment@gmail.com',
          channel: 'email'
        })
      });
      const data = await response.json();
      if (data.success && data.message) {
        if (data.subject) setSubject(data.subject);
        setBodyText(data.message);
      } else {
        setBodyText(getDefaultEmailBody());
      }
    } catch {
      setBodyText(getDefaultEmailBody());
    } finally {
      setIsGenerating(false);
    }
  }, [business, currentDev.email, currentDev.name, currentDev.whatsapp, getDefaultEmailBody]);

  useEffect(() => {
    if (business) {
      const timer = setTimeout(() => {
        setSubject(`Website Opportunity for ${business.name}`);
        setRecipientEmail(business.website ? `contact@${business.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com` : '');
        generateEmailContent();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [business, selectedDeveloper, generateEmailContent]);

  if (!activeModal || activeModal.type !== 'email' || !business) {
    return null;
  }

  const handleCopy = () => {
    const fullText = `Subject: ${subject}\n\n${bodyText}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    showToast('Email content copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenEmailApp = () => {
    const mailtoUrl = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
    showToast('Opening default email client...', 'success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg glass-panel rounded-3xl border border-purple-500/30 bg-[#0b0b10] shadow-2xl p-6 space-y-5"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Email Outreach Composer</h3>
                <p className="text-xs text-zinc-400">Personalized email for {business.name}</p>
              </div>
            </div>

            <button onClick={closeModal} className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-3 text-xs">
            {/* Recipient Email */}
            <div className="space-y-1">
              <label className="text-zinc-400 font-semibold block">To (Email Address)</label>
              <input
                type="text"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="info@business.com or owner email"
                className="w-full glass-input px-3.5 py-2.5 rounded-xl font-mono text-xs"
              />
            </div>

            {/* Subject */}
            <div className="space-y-1">
              <label className="text-zinc-400 font-semibold block">Subject Line</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full glass-input px-3.5 py-2.5 rounded-xl font-medium text-xs text-white"
              />
            </div>

            {/* Email Message */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-zinc-400 font-semibold">Email Body</label>
                {isGenerating && (
                  <span className="text-[10px] text-purple-400 flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Generating AI Email...
                  </span>
                )}
              </div>
              <textarea
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                rows={8}
                className="w-full glass-input p-3.5 rounded-xl font-sans leading-relaxed text-xs resize-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-bold transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Email'}
            </button>

            <button
              onClick={handleOpenEmailApp}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold text-xs shadow-lg shadow-purple-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Mail className="w-4 h-4" />
              Open Email App
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
