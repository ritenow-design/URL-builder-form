// Mock data for Cognos DAT1 URL Builder application
export const mockData = {
  divisions: [
    { value: 'Caribbean Latin America', text: 'Caribbean Latin America' },
    { value: 'North America', text: 'North America' },
    { value: 'Europe', text: 'Europe' },
    { value: 'Asia Pacific', text: 'Asia Pacific' }
  ],
  
  regions: {
    'Caribbean Latin America': [
      { value: 'Caribbean', text: 'Caribbean' },
      { value: 'Central America', text: 'Central America' },
      { value: 'South America', text: 'South America' }
    ],
    'North America': [
      { value: 'United States', text: 'United States' },
      { value: 'Canada', text: 'Canada' }
    ],
    'Europe': [
      { value: 'Western Europe', text: 'Western Europe' },
      { value: 'Eastern Europe', text: 'Eastern Europe' }
    ],
    'Asia Pacific': [
      { value: 'Southeast Asia', text: 'Southeast Asia' },
      { value: 'East Asia', text: 'East Asia' }
    ]
  },

  countries: {
    'Caribbean': [
      { value: 'Dominican Republic', text: 'Dominican Republic' },
      { value: 'Jamaica', text: 'Jamaica' },
      { value: 'Bahamas', text: 'Bahamas' }
    ],
    'United States': [
      { value: 'United States', text: 'United States' }
    ],
    'Western Europe': [
      { value: 'United Kingdom', text: 'United Kingdom' },
      { value: 'Germany', text: 'Germany' },
      { value: 'France', text: 'France' }
    ]
  },

  timeFrames: [
    { value: 'Monthly', text: 'Monthly' },
    { value: 'Weekly', text: 'Weekly' },
    { value: 'Daily', text: 'Daily' },
    { value: 'Custom', text: 'Custom Date Range' }
  ],

  currencies: [
    { value: 'USD', text: 'US Dollar' },
    { value: 'EUR', text: 'Euro' },
    { value: 'GBP', text: 'British Pound' },
    { value: 'CAD', text: 'Canadian Dollar' }
  ],

  metrics: [
    { value: 'ADR', text: 'Average Daily Rate (ADR)' },
    { value: 'RevPAR', text: 'Revenue per Available Room (RevPAR)' },
    { value: 'Occupancy', text: 'Occupancy %' },
    { value: 'Revenue', text: 'Room Revenue' },
    { value: 'RoomNights', text: 'Room Nights' },
    { value: 'Market Share', text: 'Market Share' }
  ],

  segmentation: [
    { value: 'All', text: 'All Segments' },
    { value: 'Corporate', text: 'Corporate' },
    { value: 'Leisure', text: 'Leisure' },
    { value: 'Group', text: 'Group' }
  ],

  marketCategory: [
    { value: 'All', text: 'All Markets' },
    { value: 'Luxury', text: 'Luxury' },
    { value: 'Premium', text: 'Premium' },
    { value: 'Select', text: 'Select' }
  ],

  weeklyCuts: [
    { value: 'Sunday', text: 'Sunday' },
    { value: 'Monday', text: 'Monday' },
    { value: 'Tuesday', text: 'Tuesday' }
  ],

  loaOptions: [
    { value: 'All', text: 'All' },
    { value: 'Tiers', text: 'Custom Tiers' }
  ],

  outputFormats: [
    { value: 'Display', text: 'Display (HTML)' },
    { value: 'Print', text: 'Print (PDF)' },
    { value: 'Export', text: 'Export (Excel)' }
  ],

  reportContents: [
    { value: 'Summary', text: 'Summary Report' },
    { value: 'Detailed', text: 'Detailed Report' },
    { value: 'Comparative', text: 'Comparative Analysis' }
  ]
};

export const baseUrl = 'https://mrdwdev.ca.analytics.ibm.com/bi/?perspective=authoring&id=i1F395CEAFE6F4978B5F37832D6E95F7D&objRef=i1F395CEAFE6F4978B5F37832D6E95F7D&action=run&format=HTML&run.prompt=false';

