import { Business, Lead, SearchHistoryItem, WebsiteStatusFilter, LeadStatus } from './types';

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead_sample_1',
    name: 'Royal Family Restaurant',
    category: 'Restaurant',
    rating: 4.5,
    reviewsCount: 320,
    address: '14, Club Road, Near Mithanpura Chowk, Muzaffarpur',
    city: 'Muzaffarpur',
    state: 'Bihar',
    phone: '+91 70615 59208',
    website: null,
    hasWebsiteDetected: false,
    websiteStatusText: 'Website not detected in available listing data',
    latitude: 26.1209,
    longitude: 85.3647,
    image: 'https://picsum.photos/seed/restaurant1/400/250',
    potentialClient: true,
    leadStatus: 'New',
    notes: 'Owner interested in a quick digital menu & table reservation concept.',
    dateAdded: '2026-08-01',
    updatedAt: '2026-08-01',
    assignedDeveloper: 'Rounak Web Dev'
  },
  {
    id: 'lead_sample_2',
    name: 'Glamour Touch Studio & Spa',
    category: 'Salon',
    rating: 4.8,
    reviewsCount: 145,
    address: '42, Boring Road, Opposite V-Mart, Patna',
    city: 'Patna',
    state: 'Bihar',
    phone: '+91 92052 95106',
    website: null,
    hasWebsiteDetected: false,
    websiteStatusText: 'Website not detected in available listing data',
    latitude: 25.6093,
    longitude: 85.1235,
    image: 'https://picsum.photos/seed/salon1/400/250',
    potentialClient: true,
    leadStatus: 'Contacted',
    notes: 'Sent WhatsApp intro message on Tuesday. Follow up on appointment booking site idea.',
    dateAdded: '2026-08-03',
    updatedAt: '2026-08-04',
    assignedDeveloper: 'Vikram Web Dev'
  },
  {
    id: 'lead_sample_3',
    name: 'Iron Paradise Gym',
    category: 'Gym',
    rating: 4.6,
    reviewsCount: 210,
    address: '88, Connaught Place, Block B, Delhi',
    city: 'Delhi',
    state: 'Delhi',
    phone: '+91 98102 34567',
    website: null,
    hasWebsiteDetected: false,
    websiteStatusText: 'Website not detected in available listing data',
    latitude: 28.6315,
    longitude: 77.2167,
    image: 'https://picsum.photos/seed/gym1/400/250',
    potentialClient: true,
    leadStatus: 'Interested',
    notes: 'Owner wants membership subscription landing page.',
    dateAdded: '2026-08-05',
    updatedAt: '2026-08-06',
    assignedDeveloper: 'Rounak Web Dev'
  }
];

export const INITIAL_SEARCH_HISTORY: SearchHistoryItem[] = [
  {
    id: 'hist_1',
    term: 'Restaurant',
    location: 'Muzaffarpur, Bihar',
    ratingFilter: '4+',
    websiteStatusFilter: 'not_detected',
    timestamp: '2026-08-07 14:30',
    resultsCount: 24,
    potentialLeadsCount: 15
  },
  {
    id: 'hist_2',
    term: 'Salon',
    location: 'Patna, Bihar',
    ratingFilter: 'Any',
    websiteStatusFilter: 'all',
    timestamp: '2026-08-06 10:15',
    resultsCount: 18,
    potentialLeadsCount: 11
  }
];

// Helper to convert saved leads to downloadable CSV
export function convertLeadsToCSV(leads: Lead[]): string {
  const headers = [
    'Business Name',
    'Category',
    'Phone',
    'Address',
    'Website',
    'Rating',
    'Reviews',
    'Latitude',
    'Longitude',
    'Website Status',
    'Lead Status',
    'Notes',
    'Date Added'
  ];

  const rows = leads.map(lead => [
    `"${(lead.name || '').replace(/"/g, '""')}"`,
    `"${(lead.category || '').replace(/"/g, '""')}"`,
    `"${(lead.phone || '').replace(/"/g, '""')}"`,
    `"${(lead.address || '').replace(/"/g, '""')}"`,
    `"${(lead.website || 'Not Detected').replace(/"/g, '""')}"`,
    lead.rating || 0,
    lead.reviewsCount || 0,
    lead.latitude || '',
    lead.longitude || '',
    `"${lead.websiteStatusText.replace(/"/g, '""')}"`,
    `"${lead.leadStatus}"`,
    `"${(lead.notes || '').replace(/"/g, '""')}"`,
    `"${lead.dateAdded}"`
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
