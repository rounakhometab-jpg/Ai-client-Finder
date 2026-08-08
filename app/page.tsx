'use client';

import React from 'react';
import { StoreProvider, useStore } from '@/components/StoreContext';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeaderNav from '@/components/HeaderNav';
import DashboardView from '@/components/DashboardView';
import SearchPanel from '@/components/SearchPanel';
import LeadsView from '@/components/LeadsView';
import SearchHistoryView from '@/components/SearchHistoryView';
import AiOutreachGenerator from '@/components/AiOutreachGenerator';
import DeveloperProfilesView from '@/components/DeveloperProfilesView';
import SettingsView from '@/components/SettingsView';
import BusinessDetailsModal from '@/components/BusinessDetailsModal';
import WhatsAppComposerModal from '@/components/WhatsAppComposerModal';
import EmailComposerModal from '@/components/EmailComposerModal';
import ToastContainer from '@/components/ToastContainer';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { activeTab } = useStore();

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-purple-500 selection:text-white">
      {/* Background canvas */}
      <AnimatedBackground />

      {/* Main App Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <HeaderNav />

        {/* Content Body */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {activeTab === 'dashboard' && <DashboardView />}
              {activeTab === 'search' && <SearchPanel />}
              {activeTab === 'leads' && <LeadsView />}
              {activeTab === 'history' && <SearchHistoryView />}
              {activeTab === 'ai_generator' && <AiOutreachGenerator />}
              {activeTab === 'profiles' && <DeveloperProfilesView />}
              {activeTab === 'settings' && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-purple-500/10 bg-[#050507]/90 py-8 text-center text-xs text-zinc-400 space-y-3 pb-24 lg:pb-8">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">AI Client Finder</span>
              <span>— Discovery & Outreach Management Platform</span>
            </div>

            <div className="flex items-center gap-4 text-zinc-400 font-mono text-[11px]">
              <span>Rounak Web Dev (+91 7061559208)</span>
              <span>•</span>
              <span>Vikram Web Dev (+91 9205295106)</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Modals & Toast Containers */}
      <BusinessDetailsModal />
      <WhatsAppComposerModal />
      <EmailComposerModal />
      <ToastContainer />
    </div>
  );
}

export default function Page() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
