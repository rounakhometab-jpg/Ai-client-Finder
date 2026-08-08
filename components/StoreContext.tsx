'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Business,
  Lead,
  SearchHistoryItem,
  WebsiteStatusFilter,
  LeadStatus,
  DeveloperProfile,
  DEVELOPERS
} from '@/lib/types';
import { INITIAL_LEADS, INITIAL_SEARCH_HISTORY, convertLeadsToCSV } from '@/lib/store';

export type TabType = 'dashboard' | 'search' | 'leads' | 'history' | 'ai_generator' | 'profiles' | 'settings';

interface ToastItem {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'danger';
}

interface StoreContextType {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  leads: Lead[];
  saveLead: (business: Business) => void;
  removeLead: (id: string) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  updateLeadNotes: (id: string, notes: string) => void;
  clearLeads: () => void;
  searchHistory: SearchHistoryItem[];
  addSearchHistory: (item: Omit<SearchHistoryItem, 'id' | 'timestamp'>) => void;
  deleteSearchHistoryItem: (id: string) => void;
  clearSearchHistory: () => void;
  selectedDeveloper: 'Rounak Web Dev' | 'Vikram Web Dev';
  setSelectedDeveloper: (dev: 'Rounak Web Dev' | 'Vikram Web Dev') => void;
  
  // Search parameters & results
  searchLocation: string;
  setSearchLocation: (loc: string) => void;
  searchCategory: string;
  setSearchCategory: (cat: string) => void;
  searchRating: string;
  setSearchRating: (rating: string) => void;
  searchWebsiteStatus: WebsiteStatusFilter;
  setSearchWebsiteStatus: (status: WebsiteStatusFilter) => void;
  searchResults: Business[];
  isSearching: boolean;
  searchStep: string;
  totalResults: number;
  potentialLeadsCount: number;
  performSearch: (overrideParams?: { query?: string; location?: string; rating?: string; websiteStatus?: WebsiteStatusFilter }) => Promise<void>;
  
  // Modals & Outreach
  activeModal: {
    type: 'business_details' | 'whatsapp' | 'email' | 'edit_lead';
    data?: any;
  } | null;
  openModal: (type: 'business_details' | 'whatsapp' | 'email' | 'edit_lead', data?: any) => void;
  closeModal: () => void;
  
  // Toasts
  toasts: ToastItem[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'danger') => void;
  
  // Export
  exportLeadsToCSV: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [selectedDeveloper, setSelectedDeveloper] = useState<'Rounak Web Dev' | 'Vikram Web Dev'>(() => {
    if (typeof window !== 'undefined') {
      const savedDev = localStorage.getItem('ai_client_finder_dev');
      if (savedDev === 'Vikram Web Dev' || savedDev === 'Rounak Web Dev') {
        return savedDev;
      }
    }
    return 'Rounak Web Dev';
  });
  
  const [leads, setLeads] = useState<Lead[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedLeads = localStorage.getItem('ai_client_finder_leads');
        if (savedLeads) return JSON.parse(savedLeads);
      } catch (e) {
        console.error('Failed to parse leads:', e);
      }
    }
    return INITIAL_LEADS;
  });

  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedHistory = localStorage.getItem('ai_client_finder_history');
        if (savedHistory) return JSON.parse(savedHistory);
      } catch (e) {
        console.error('Failed to parse search history:', e);
      }
    }
    return INITIAL_SEARCH_HISTORY;
  });
  
  const [searchLocation, setSearchLocation] = useState('Muzaffarpur, Bihar');
  const [searchCategory, setSearchCategory] = useState('Restaurant');
  const [searchRating, setSearchRating] = useState('any');
  const [searchWebsiteStatus, setSearchWebsiteStatus] = useState<WebsiteStatusFilter>('all');
  
  const [searchResults, setSearchResults] = useState<Business[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchStep, setSearchStep] = useState('');
  const [totalResults, setTotalResults] = useState(0);
  const [potentialLeadsCount, setPotentialLeadsCount] = useState(0);
  
  const [activeModal, setActiveModal] = useState<{
    type: 'business_details' | 'whatsapp' | 'email' | 'edit_lead';
    data?: any;
  } | null>(null);
  
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Sync initial defaults to localStorage if not set
  useEffect(() => {
    try {
      if (!localStorage.getItem('ai_client_finder_leads')) {
        localStorage.setItem('ai_client_finder_leads', JSON.stringify(INITIAL_LEADS));
      }
      if (!localStorage.getItem('ai_client_finder_history')) {
        localStorage.setItem('ai_client_finder_history', JSON.stringify(INITIAL_SEARCH_HISTORY));
      }
    } catch (e) {
      console.error('Error syncing initial storage:', e);
    }
  }, []);

  // Sync leads to localStorage
  const saveLeadsToStorage = (updated: Lead[]) => {
    setLeads(updated);
    try {
      localStorage.setItem('ai_client_finder_leads', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save leads to storage:', e);
    }
  };

  // Sync search history
  const saveHistoryToStorage = (updated: SearchHistoryItem[]) => {
    setSearchHistory(updated);
    try {
      localStorage.setItem('ai_client_finder_history', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save search history to storage:', e);
    }
  };

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'danger' = 'success') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const saveLead = (business: Business) => {
    const existing = leads.find(l => l.id === business.id || l.name.toLowerCase() === business.name.toLowerCase());
    if (existing) {
      showToast(`"${business.name}" is already in your saved leads!`, 'info');
      return;
    }

    const newLead: Lead = {
      ...business,
      leadStatus: 'New',
      notes: !business.hasWebsiteDetected ? 'Website not detected in available listing data. Good candidate for outreach.' : '',
      dateAdded: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      assignedDeveloper: selectedDeveloper
    };

    const updated = [newLead, ...leads];
    saveLeadsToStorage(updated);
    showToast(`Lead saved successfully! ❤️`, 'success');
  };

  const removeLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    saveLeadsToStorage(updated);
    showToast('Lead removed from saved list.', 'info');
  };

  const updateLeadStatus = (id: string, status: LeadStatus) => {
    const updated = leads.map(l => {
      if (l.id === id) {
        return { ...l, leadStatus: status, updatedAt: new Date().toISOString().split('T')[0] };
      }
      return l;
    });
    saveLeadsToStorage(updated);
    showToast(`Status updated to "${status}"`, 'success');
  };

  const updateLeadNotes = (id: string, notes: string) => {
    const updated = leads.map(l => {
      if (l.id === id) {
        return { ...l, notes, updatedAt: new Date().toISOString().split('T')[0] };
      }
      return l;
    });
    saveLeadsToStorage(updated);
    showToast('Notes updated successfully.', 'success');
  };

  const clearLeads = () => {
    saveLeadsToStorage([]);
    showToast('All saved leads cleared.', 'warning');
  };

  const addSearchHistory = (item: Omit<SearchHistoryItem, 'id' | 'timestamp'>) => {
    const newItem: SearchHistoryItem = {
      ...item,
      id: `hist_${Date.now()}`,
      timestamp: new Date().toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' })
    };
    const updated = [newItem, ...searchHistory.slice(0, 19)];
    saveHistoryToStorage(updated);
  };

  const deleteSearchHistoryItem = (id: string) => {
    const updated = searchHistory.filter(h => h.id !== id);
    saveHistoryToStorage(updated);
    showToast('History item deleted.', 'info');
  };

  const clearSearchHistory = () => {
    saveHistoryToStorage([]);
    showToast('Search history cleared.', 'warning');
  };

  const openModal = (type: 'business_details' | 'whatsapp' | 'email' | 'edit_lead', data?: any) => {
    setActiveModal({ type, data });
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const performSearch = async (overrideParams?: { query?: string; location?: string; rating?: string; websiteStatus?: WebsiteStatusFilter }) => {
    const q = overrideParams?.query ?? searchCategory;
    const loc = overrideParams?.location ?? searchLocation;
    const r = overrideParams?.rating ?? searchRating;
    const ws = overrideParams?.websiteStatus ?? searchWebsiteStatus;

    setIsSearching(true);
    setSearchStep('Preparing search...');

    try {
      await new Promise(res => setTimeout(res, 350));
      setSearchStep('Discovering businesses...');

      await new Promise(res => setTimeout(res, 400));
      setSearchStep('Analyzing business listings...');

      await new Promise(res => setTimeout(res, 350));
      setSearchStep('Finding potential opportunities...');

      const response = await fetch(`/api/search?query=${encodeURIComponent(q)}&location=${encodeURIComponent(loc)}&rating=${r}&websiteStatus=${ws}&limit=30`);
      const data = await response.json();

      if (data.success) {
        setSearchResults(data.data || []);
        setTotalResults(data.total || 0);
        setPotentialLeadsCount(data.potentialLeadsCount || 0);

        addSearchHistory({
          term: q,
          location: loc,
          ratingFilter: r,
          websiteStatusFilter: ws,
          resultsCount: data.total || 0,
          potentialLeadsCount: data.potentialLeadsCount || 0
        });

        showToast(`Found ${data.total} businesses (${data.potentialLeadsCount} potential leads)`, 'success');
      } else {
        showToast('Search error. Showing local recommendations.', 'warning');
      }
    } catch (err) {
      console.error('Search error:', err);
      showToast('Network error during search. Please retry.', 'danger');
    } finally {
      setIsSearching(false);
      setSearchStep('');
    }
  };

  const exportLeadsToCSV = () => {
    if (leads.length === 0) {
      showToast('No leads available to export.', 'warning');
      return;
    }

    const csvContent = convertLeadsToCSV(leads);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ai_client_finder_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Leads exported to CSV successfully! 📊', 'success');
  };

  return (
    <StoreContext.Provider
      value={{
        activeTab,
        setActiveTab,
        leads,
        saveLead,
        removeLead,
        updateLeadStatus,
        updateLeadNotes,
        clearLeads,
        searchHistory,
        addSearchHistory,
        deleteSearchHistoryItem,
        clearSearchHistory,
        selectedDeveloper,
        setSelectedDeveloper: (dev) => {
          setSelectedDeveloper(dev);
          localStorage.setItem('ai_client_finder_dev', dev);
          showToast(`Active Developer set to ${dev}`, 'info');
        },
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
        performSearch,
        activeModal,
        openModal,
        closeModal,
        toasts,
        showToast,
        exportLeadsToCSV
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
}
