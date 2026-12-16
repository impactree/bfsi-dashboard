import { CompanyData, CompanySummary, PhysicalRisk } from './types';

export const MOCK_UNIVERSE: CompanySummary[] = [
  {
    id: 'c-123',
    name: 'Tata Steel Ltd.',
    ticker: 'TATASTEEL',
    lei: '335800U45W3452H234',
    region: 'APAC',
    sector: 'Materials / Steel',
    industry: 'Steel Manufacturing',
    status: 'PUBLISHED',
    riskScores: { s: 42, p: 88, o: 65, f: 35, t: 55 },
    financialYear: 'FY2024',
    lastUpdated: '2 hours ago',
    pipelineHistory: [
      { fy: 'FY2024', status: 'PUBLISHED', lastUpdated: '2 hours ago' },
      { fy: 'FY2023', status: 'PUBLISHED', lastUpdated: '1 year ago' },
      { fy: 'FY2022', status: 'PUBLISHED', lastUpdated: '2 years ago' }
    ]
  },
  {
    id: 'c-124',
    name: 'Tesla Inc.',
    ticker: 'TSLA',
    lei: '5493006MNBJD5Z0A32',
    region: 'NA',
    sector: 'Auto / EV',
    industry: 'Automotive',
    status: 'FETCHING',
    riskScores: { s: 0, p: 0, o: 0, f: 0, t: 0 },
    financialYear: 'FY2024',
    lastUpdated: 'Just now',
    pipelineHistory: [
      { fy: 'FY2024', status: 'FETCHING', lastUpdated: 'Just now' },
      { fy: 'FY2023', status: 'PUBLISHED', lastUpdated: '8 months ago' }
    ]
  },
  {
    id: 'c-125',
    name: 'Orsted A/S',
    ticker: 'ORSTED',
    lei: '2138006MNBJD5Z0A32',
    region: 'EU',
    sector: 'Energy',
    industry: 'Renewable Energy',
    status: 'NEEDS_REVIEW',
    riskScores: { s: 15, p: 20, o: 45, f: 60, t: 30 },
    financialYear: 'FY2023',
    lastUpdated: '1 day ago',
    pipelineHistory: [
      { fy: 'FY2023', status: 'NEEDS_REVIEW', lastUpdated: '1 day ago' },
      { fy: 'FY2022', status: 'PUBLISHED', lastUpdated: '1 year ago' }
    ]
  },
  {
    id: 'c-126',
    name: 'Evergreen Marine',
    ticker: '2603',
    lei: '9845006MNBJD5Z0A32',
    region: 'APAC',
    sector: 'Transportation',
    industry: 'Maritime Shipping',
    status: 'ERROR',
    riskScores: { s: 0, p: 0, o: 0, f: 0, t: 0 },
    financialYear: 'FY2023',
    lastUpdated: '5 hours ago'
  },
  {
    id: 'c-127',
    name: 'Rio Tinto Group',
    ticker: 'RIO',
    lei: '529900I912030201',
    region: 'EU',
    sector: 'Materials / Mining',
    industry: 'Mining & Metals',
    status: 'PUBLISHED',
    riskScores: { s: 68, p: 55, o: 82, f: 15, t: 40 },
    financialYear: 'FY2024',
    lastUpdated: '30 mins ago'
  },
  {
    id: 'c-128',
    name: 'Petrobras',
    ticker: 'PBR',
    lei: '5493006MNBJD5Z0A99',
    region: 'LATAM',
    sector: 'Energy / Oil',
    industry: 'Oil & Gas',
    status: 'SCORING',
    riskScores: { s: 85, p: 40, o: 50, f: 60, t: 70 },
    financialYear: 'FY2024',
    lastUpdated: '10 mins ago'
  },
  {
    id: 'c-indus',
    name: 'Indus Towers Limited',
    ticker: 'INDUSTOWER',
    lei: '335800GW8ASOBX4WEL25',
    region: 'APAC',
    sector: 'Telecommunications',
    industry: 'Telecom Infrastructure',
    status: 'PUBLISHED',
    riskScores: { s: 0, p: 0, o: 0, f: 0, t: 0 },
    financialYear: 'FY2024',
    lastUpdated: 'Just now'
  }
];

export const MOCK_COMPANY: CompanyData = {
  id: 'c-123',
  name: 'Tata Steel Ltd.',
  ticker: 'TATASTEEL',
  lei: '335800U45W3452H234',
  sector: 'Materials / Steel',
  industry: 'Steel Manufacturing',
  financialYear: 'FY2024',
  status: 'LIVE',
  lastUpdated: '2 hours ago',
  version: 'v2024.05.12',
  registrationDetails: {
    cin: 'L27100MH1907PLC000260',
    registeredAddress: 'Bombay House, 24, Homi Mody Street, Fort, Mumbai, Maharashtra, 400001, India',
    incorporationDate: 'August 26, 1907',
    entityType: 'Public Limited Company',
    jurisdiction: 'India'
  },
  pillars: {
    sustainability: {
      id: 'sus',
      name: 'Sustainability Risk',
      score: 42,
      trend: 'down',
      trendValue: 2.5,
      drivers: [
        { id: 'd1', name: 'Scope 1 Emissions', impact: 80 },
        { id: 'd2', name: 'Water Usage Intensity', impact: 60 },
        { id: 'd3', name: 'Waste Recycling', impact: 40 },
      ]
    },
    pchi: {
      id: 'pchi',
      name: 'PCHI (Climate)',
      score: 88, // High Risk
      trend: 'up',
      trendValue: 5.1,
      drivers: [
        { id: 'd4', name: 'Coastal Flood Risk', impact: 95 },
        { id: 'd5', name: 'Heat Stress (India Ops)', impact: 90 },
        { id: 'd6', name: 'Cyclone Vulnerability', impact: 75 },
      ]
    },
    operational: {
      id: 'ops',
      name: 'Operational Risk',
      score: 65,
      trend: 'stable',
      trendValue: 0,
      drivers: [
        { id: 'd7', name: 'Supply Chain Disruption', impact: 70 },
        { id: 'd8', name: 'Labor Strike History', impact: 50 },
      ]
    },
    financial: {
      id: 'fin',
      name: 'Financial Risk',
      score: 35,
      trend: 'down',
      trendValue: 1.2,
      drivers: [
        { id: 'd9', name: 'Debt/Equity Ratio', impact: 45 },
        { id: 'd10', name: 'Liquidity Coverage', impact: 30 },
      ]
    },
    transition: {
      id: 'trans',
      name: 'Transition Risk',
      score: 55,
      trend: 'up',
      trendValue: 3.2,
      drivers: [
        { id: 'd11', name: 'Carbon Tax Exposure', impact: 85 },
        { id: 'd12', name: 'Renewable Energy Mix', impact: 45 },
        { id: 'd13', name: 'EV Transition Strategy', impact: 60 },
      ]
    }
  },
  indicators: [
    { id: 'i1', name: 'Total Scope 1 Emissions', value: 32.5, unit: 'MtCO2e', confidence: 98, source: 'Annual Report 2023', isOverridden: false, pillarId: 'sus', lastUpdated: '2024-01-15', collectionFrequency: 'Annual' },
    { id: 'i2', name: 'Water Withdrawal', value: 15000, unit: 'Megaliters', confidence: 85, source: 'Sustainability Report', isOverridden: true, pillarId: 'sus', overrideReason: 'Correction based on Q3 audit', lastUpdated: '2024-02-20', collectionFrequency: 'Quarterly' },
    { id: 'i3', name: 'Lost Time Injury Rate', value: 0.45, unit: 'Rate', confidence: 92, source: 'Safety Filing', isOverridden: false, pillarId: 'ops', lastUpdated: '2024-03-10', collectionFrequency: 'Event-driven' },
    { id: 'i4', name: 'EBITDA Margin', value: 14.2, unit: '%', confidence: 99, source: 'Bloomberg', isOverridden: false, pillarId: 'fin', lastUpdated: '2024-05-01', collectionFrequency: 'Real-time' },
    { id: 'i5', name: 'Net Debt', value: 7.2, unit: 'Bn USD', confidence: 70, source: 'AI Inference (News)', isOverridden: false, pillarId: 'fin', lastUpdated: '2024-05-10', collectionFrequency: 'Weekly' },
    { id: 'i6', name: 'Coastal Flood Risk Level', value: 8.5, unit: 'Score', confidence: 95, source: 'Climate Model v1.1', isOverridden: false, pillarId: 'pchi', lastUpdated: '2024-04-15', collectionFrequency: 'Monthly' },
    { id: 'i7', name: 'Heat Stress Exposure', value: 92, unit: 'Index', confidence: 90, source: 'Satellite Data', isOverridden: false, pillarId: 'pchi', lastUpdated: '2024-04-20', collectionFrequency: 'Daily' },
    { id: 'i8', name: 'Carbon Price Sensitivity', value: 75, unit: 'USD/t', confidence: 88, source: 'Internal Risk Model', isOverridden: false, pillarId: 'trans', lastUpdated: '2024-04-25', collectionFrequency: 'Quarterly' },
    { id: 'i9', name: 'Renewable Energy Share', value: 12.5, unit: '%', confidence: 95, source: 'Sustainability Report', isOverridden: false, pillarId: 'trans', lastUpdated: '2024-05-05', collectionFrequency: 'Annual' },
    { id: 'i10', name: 'Cybersecurity Maturity', value: 4.2, unit: 'Score', confidence: 88, source: 'IT Audit 2023', isOverridden: false, pillarId: 'ops', lastUpdated: '2024-02-15', collectionFrequency: 'Bi-annual' },
    { id: 'i11', name: 'Community Investment', value: 1.2, unit: 'Mn USD', confidence: 94, source: 'CSR Report', isOverridden: false, pillarId: 'sus', lastUpdated: '2024-03-01', collectionFrequency: 'Annual' },
    { id: 'i12', name: 'Supplier ESG Audit Coverage', value: 65, unit: '%', confidence: 82, source: 'Supply Chain Disclosure', isOverridden: false, pillarId: 'ops', lastUpdated: '2024-04-10', collectionFrequency: 'Quarterly' },
  ],
  evidence: [
    { id: 'e1', type: 'PDF', name: 'Tata Steel Integrated Report 2023-24.pdf', date: '2024-05-01', status: 'processed', tags: ['Annual Report', 'Financials'] },
    { id: 'e2', type: 'NEWS', name: 'Reuters: Blast furnace shut down scheduled', date: '2024-04-15', status: 'processed', tags: ['Operational', 'News'] },
    { id: 'e3', type: 'URL', name: 'https://tatasteel.com/sustainability/water', date: '2024-02-10', status: 'processed', tags: ['ESG', 'Water'] },
    { id: 'e4', type: 'XLSX', name: 'Tata_Steel_Annual_Returns_2023.xlsx', date: '2024-03-20', status: 'processed', tags: ['Compliance', 'Official'] },
    { id: 'e5', type: 'PDF', name: 'Supply Chain Code of Conduct v4.pdf', date: '2024-04-05', status: 'processed', tags: ['Governance', 'Policy'] },
  ]
};

export const MOCK_PHYSICAL_RISKS: PhysicalRisk[] = [
  {
    companyId: 'c-indus',
    companyName: 'Indus Towers Limited',
    sites: [
      {
        id: 'it-1',
        name: 'DLF Cyber City Tower A, Gurugram',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 28.4943, lng: 77.0856, address: 'Gurugram, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 58.0, overall: 8.7 }
      },
      {
        id: 'it-2',
        name: 'ESPEE IT Park, Chennai',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 13.0569, lng: 80.2209, address: 'Chennai, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 6.93, drought: 0, heatStress: 47.0, overall: 8.09 }
      },
      {
        id: 'it-3',
        name: 'Bidhannagar, Kolkata',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 22.5726, lng: 88.4339, address: 'Kolkata, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 42.82, drought: 0, heatStress: 49.5, overall: 13.85 }
      },
      {
        id: 'it-4',
        name: 'Vijay Nagar, Indore',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 22.7196, lng: 75.8872, address: 'Indore, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 52.0, overall: 7.8 }
      },
      {
        id: 'it-5',
        name: 'Marol, Andheri East, Mumbai',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 19.1136, lng: 72.8697, address: 'Mumbai, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 7.92, drought: 0, heatStress: 38.5, overall: 6.96 }
      },
      {
        id: 'it-6',
        name: 'Viman Nagar, Pune',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 18.5679, lng: 73.9143, address: 'Pune, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 40.0, overall: 6.0 }
      },
      {
        id: 'it-7',
        name: 'Info Technology Park, Gurugram',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 28.4595, lng: 77.0935, address: 'Gurugram, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 57.5, overall: 8.63 }
      },
      {
        id: 'it-8',
        name: 'Okaya Center, Noida',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 28.5355, lng: 77.3910, address: 'Noida, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 55.0, overall: 8.25 }
      },
      {
        id: 'it-9',
        name: 'Palarivattom, Kochi',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 10.0022, lng: 76.3019, address: 'Kochi, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 5.12, drought: 0, heatStress: 36.0, overall: 6.17 }
      },
      {
        id: 'it-10',
        name: 'DLF Cyber City Tower B, Gurugram',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 28.4944, lng: 77.0934, address: 'Gurugram, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 58.0, overall: 8.7 }
      },
      {
        id: 'it-11',
        name: 'Gachibowli, Hyderabad',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 17.4401, lng: 78.3678, address: 'Hyderabad, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 48.0, overall: 7.2 }
      },
      {
        id: 'it-12',
        name: 'Kanan Vihar, Bhubaneswar',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 20.2961, lng: 85.8245, address: 'Bhubaneswar, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 46.0, overall: 6.9 }
      },
      {
        id: 'it-13',
        name: 'Raipur, Chhattisgarh',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 21.2514, lng: 81.6296, address: 'Raipur, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 53.5, overall: 8.03 }
      },
      {
        id: 'it-14',
        name: 'Buddha Colony, Patna',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 25.6093, lng: 85.1376, address: 'Patna, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 51.0, overall: 7.65 }
      },
      {
        id: 'it-15',
        name: 'Ashok Nagar, Jaipur',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 26.9124, lng: 75.7873, address: 'Jaipur, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 62.0, overall: 9.3 }
      },
      {
        id: 'it-16',
        name: 'BTM 1st Stage, Bengaluru',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 12.9166, lng: 77.6101, address: 'Bengaluru, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 22.0, overall: 3.3 }
      },
      {
        id: 'it-17',
        name: 'Jubilee Hills, Hyderabad',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 17.4317, lng: 78.4072, address: 'Hyderabad, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 45.0, overall: 6.75 }
      },
      {
        id: 'it-18',
        name: 'Thaltej, Ahmedabad',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 23.0395, lng: 72.5169, address: 'Ahmedabad, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 67.0, overall: 10.05 }
      },
      {
        id: 'it-19',
        name: 'Vasant Kunj, New Delhi',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 28.5245, lng: 77.1579, address: 'New Delhi, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 56.0, overall: 8.4 }
      },
      {
        id: 'it-20',
        name: 'India (Generic)',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 20.5937, lng: 78.9629, address: 'India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 44.0, overall: 6.6 }
      },
      {
        id: 'it-21',
        name: 'Indus Towers 2 - DLF Cyber City Tower A, Gurugram',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 28.4942, lng: 77.0857, address: 'Gurugram, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 58.0, overall: 8.7 }
      },
      {
        id: 'it-22',
        name: 'Indus Towers 2 - ESPEE IT Park, Chennai',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 13.0570, lng: 80.2210, address: 'Chennai, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 6.93, drought: 0, heatStress: 47.0, overall: 8.09 }
      },
      {
        id: 'it-23',
        name: 'Indus Towers 2 - DLF Cyber City Tower B, Gurugram',
        businessUnit: 'Outdoor Infrastructure',
        location: { lat: 28.4945, lng: 77.0935, address: 'Gurugram, India' },
        risks: { flood: 0, cyclone: 0, seaLevel: 0, drought: 0, heatStress: 58.0, overall: 8.7 }
      }
    ]
  },
  {
    companyId: 'c-tata-motors',
    companyName: 'Tata Motors Limited',
    sites: [
      {
        id: 'tm-1',
        name: 'Bombay House (Corporate HQ)',
        businessUnit: 'Corporate HQ',
        location: { lat: 18.9322, lng: 72.8329, address: 'Mumbai, India' },
        risks: { flood: 85.4, cyclone: 48.2, seaLevel: 92.1, drought: 5.4, heatStress: 88.7, overall: 57.6 }
      },
      {
        id: 'tm-2',
        name: 'Pimpri-Chinchwad Plant',
        businessUnit: 'Manufacturing',
        location: { lat: 18.6270, lng: 73.7997, address: 'Pune, India' },
        risks: { flood: 42.1, cyclone: 12.5, seaLevel: 0.0, drought: 68.4, heatStress: 84.2, overall: 41.27 }
      },
      {
        id: 'tm-3',
        name: 'Jamshedpur CV Plant',
        businessUnit: 'Commercial Vehicles',
        location: { lat: 22.8046, lng: 86.2029, address: 'Jamshedpur, India' },
        risks: { flood: 65.8, cyclone: 55.4, seaLevel: 0.0, drought: 42.1, heatStress: 92.5, overall: 51.41 }
      },
      {
        id: 'tm-4',
        name: 'Lucknow Plant',
        businessUnit: 'Manufacturing',
        location: { lat: 26.8467, lng: 80.9462, address: 'Lucknow, India' },
        risks: { flood: 78.2, cyclone: 8.4, seaLevel: 0.0, drought: 55.3, heatStress: 95.8, overall: 45.93 }
      },
      {
        id: 'tm-5',
        name: 'Sanand Plant',
        businessUnit: 'Manufacturing',
        location: { lat: 22.9838, lng: 72.3806, address: 'Gujarat, India' },
        risks: { flood: 25.4, cyclone: 62.1, seaLevel: 12.5, drought: 88.4, heatStress: 94.2, overall: 58.71 }
      },
      {
        id: 'tm-6',
        name: 'Dharwad Plant',
        businessUnit: 'Manufacturing',
        location: { lat: 15.4589, lng: 75.0078, address: 'Karnataka, India' },
        risks: { flood: 38.2, cyclone: 18.5, seaLevel: 0.0, drought: 72.4, heatStress: 81.5, overall: 42.59 }
      },
      {
        id: 'tm-7',
        name: 'Pantnagar Plant',
        businessUnit: 'Manufacturing',
        location: { lat: 29.0305, lng: 79.4673, address: 'Uttarakhand, India' },
        risks: { flood: 95.8, cyclone: 5.2, seaLevel: 0.0, drought: 15.6, heatStress: 72.4, overall: 35.22 }
      },
      {
        id: 'tm-8',
        name: 'JLR Whitley HQ (UK)',
        businessUnit: 'Jaguar Land Rover',
        location: { lat: 52.3855, lng: -1.4883, address: 'Coventry, UK' },
        risks: { flood: 42.5, cyclone: 38.4, seaLevel: 0.0, drought: 12.5, heatStress: 15.2, overall: 23.50 }
      },
      {
        id: 'tm-9',
        name: 'JLR Solihull Plant (UK)',
        businessUnit: 'Jaguar Land Rover',
        location: { lat: 52.4357, lng: -1.7820, address: 'Solihull, UK' },
        risks: { flood: 48.2, cyclone: 41.5, seaLevel: 0.0, drought: 14.2, heatStress: 16.8, overall: 26.08 }
      },
      {
        id: 'tm-10',
        name: 'JLR Castle Bromwich (UK)',
        businessUnit: 'Jaguar Land Rover',
        location: { lat: 52.5152, lng: -1.8028, address: 'Birmingham, UK' },
        risks: { flood: 52.4, cyclone: 39.8, seaLevel: 0.0, drought: 13.5, heatStress: 18.2, overall: 26.53 }
      },
      {
        id: 'tm-11',
        name: 'JLR Halewood Plant (UK)',
        businessUnit: 'Jaguar Land Rover',
        location: { lat: 53.3503, lng: -2.8427, address: 'Liverpool, UK' },
        risks: { flood: 68.5, cyclone: 52.4, seaLevel: 35.2, drought: 8.5, heatStress: 12.4, overall: 36.06 }
      },
      {
        id: 'tm-12',
        name: 'JLR Gaydon Engineering (UK)',
        businessUnit: 'Jaguar Land Rover',
        location: { lat: 52.1866, lng: -1.4925, address: 'Gaydon, UK' },
        risks: { flood: 35.2, cyclone: 35.8, seaLevel: 0.0, drought: 11.2, heatStress: 14.5, overall: 20.96 }
      },
      {
        id: 'tm-13',
        name: 'JLR Nitra Plant (Slovakia)',
        businessUnit: 'Jaguar Land Rover',
        location: { lat: 48.3340, lng: 18.0645, address: 'Nitra, Slovakia' },
        risks: { flood: 58.2, cyclone: 22.4, seaLevel: 0.0, drought: 35.8, heatStress: 42.5, overall: 32.56 }
      },
      {
        id: 'tm-14',
        name: 'Ranjangaon Plant (Fiat JV)',
        businessUnit: 'Manufacturing JV',
        location: { lat: 18.7617, lng: 74.2415, address: 'Maharashtra, India' },
        risks: { flood: 35.4, cyclone: 15.2, seaLevel: 0.0, drought: 75.2, heatStress: 85.6, overall: 42.52 }
      },
      {
        id: 'tm-15',
        name: 'Rosslyn Assembly (South Africa)',
        businessUnit: 'International Assembly',
        location: { lat: -25.6293, lng: 28.0967, address: 'Rosslyn, South Africa' },
        risks: { flood: 22.4, cyclone: 18.5, seaLevel: 0.0, drought: 85.6, heatStress: 74.2, overall: 41.63 }
      },
      {
        id: 'tm-16',
        name: 'Gunsan Plant (Tata Daewoo)',
        businessUnit: 'Commercial Vehicles',
        location: { lat: 35.9676, lng: 126.7366, address: 'Gunsan, South Korea' },
        risks: { flood: 65.4, cyclone: 88.5, seaLevel: 85.2, drought: 12.4, heatStress: 45.6, overall: 57.92 }
      },
      {
        id: 'tm-17',
        name: 'Changshu Plant (Chery JLR JV)',
        businessUnit: 'Jaguar Land Rover JV',
        location: { lat: 31.6536, lng: 120.7523, address: 'Changshu, China' },
        risks: { flood: 88.5, cyclone: 75.4, seaLevel: 45.2, drought: 15.8, heatStress: 62.4, overall: 56.64 }
      },
      {
        id: 'tm-18',
        name: 'Itatiaia Assembly (Brazil)',
        businessUnit: 'International Assembly',
        location: { lat: -22.4961, lng: -44.5656, address: 'Itatiaia, Brazil' },
        risks: { flood: 55.4, cyclone: 12.5, seaLevel: 0.0, drought: 35.4, heatStress: 65.2, overall: 32.83 }
      },
      {
        id: 'tm-19',
        name: 'Panapakkam Plant (Tamil Nadu)',
        businessUnit: 'Manufacturing',
        location: { lat: 12.9348, lng: 79.3333, address: 'Tamil Nadu, India' },
        risks: { flood: 65.4, cyclone: 72.5, seaLevel: 25.4, drought: 68.2, heatStress: 92.4, overall: 65.92 }
      },
      {
        id: 'tm-20',
        name: 'Engineering Research Centre (ERC) Pune',
        businessUnit: 'R&D',
        location: { lat: 18.6481, lng: 73.8183, address: 'Pune, India' },
        risks: { flood: 38.5, cyclone: 11.2, seaLevel: 0.0, drought: 65.4, heatStress: 82.5, overall: 39.22 }
      },
      {
        id: 'tm-21',
        name: 'Chinchwad Works',
        businessUnit: 'Manufacturing',
        location: { lat: 18.6366, lng: 73.7915, address: 'Pune, India' },
        risks: { flood: 40.5, cyclone: 12.4, seaLevel: 0.0, drought: 67.5, heatStress: 84.1, overall: 40.69 }
      }
    ]
  },
  {
    companyId: 'c-global-logistics',
    companyName: 'Global Logistics Corp',
    sites: [
      {
        id: 'gl-1',
        name: 'Rotterdam Port Terminal',
        businessUnit: 'Maritime',
        location: { lat: 51.9225, lng: 4.47917, address: 'Rotterdam, Netherlands' },
        risks: { flood: 95.0, cyclone: 15.0, seaLevel: 98.0, drought: 5.0, heatStress: 10.0, overall: 45.0 }
      },
      {
        id: 'gl-2',
        name: 'Dubai Logistics Hub',
        businessUnit: 'Air Freight',
        location: { lat: 25.2048, lng: 55.2708, address: 'Dubai, UAE' },
        risks: { flood: 10.0, cyclone: 5.0, seaLevel: 15.0, drought: 95.0, heatStress: 98.0, overall: 42.0 }
      }
    ]
  },
];
