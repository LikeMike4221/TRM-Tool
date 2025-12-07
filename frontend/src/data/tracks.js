// International Racing Tracks Database
export const RACING_COUNTRIES = [
  { code: 'AU', name: 'Australia', flag: '🇦🇺', timezone: 'Australia/Sydney' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧', timezone: 'Europe/London' },
  { code: 'US', name: 'USA', flag: '🇺🇸', timezone: 'America/New_York' },
  { code: 'HK', name: 'Hong Kong', flag: '🇭🇰', timezone: 'Asia/Hong_Kong' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', timezone: 'Asia/Tokyo' },
  { code: 'FR', name: 'France', flag: '🇫🇷', timezone: 'Europe/Paris' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪', timezone: 'Asia/Dubai' },
  { code: 'IE', name: 'Ireland', flag: '🇮🇪', timezone: 'Europe/Dublin' },
];

export const TRACKS_BY_COUNTRY = {
  AU: [
    // NSW - New South Wales
    { name: 'Randwick', city: 'Sydney', state: 'NSW', major: true },
    { name: 'Rosehill Gardens', city: 'Sydney', state: 'NSW', major: true },
    { name: 'Warwick Farm', city: 'Sydney', state: 'NSW', major: true },
    { name: 'Canterbury Park', city: 'Sydney', state: 'NSW', major: true },
    { name: 'Newcastle', city: 'Newcastle', state: 'NSW', major: false },
    { name: 'Gosford', city: 'Gosford', state: 'NSW', major: false },
    { name: 'Tamworth', city: 'Tamworth', state: 'NSW', major: false },
    { name: 'Wagga Wagga', city: 'Wagga Wagga', state: 'NSW', major: false },
    { name: 'Nowra', city: 'Nowra', state: 'NSW', major: false },
    { name: 'Dubbo', city: 'Dubbo', state: 'NSW', major: false },
    { name: 'Ballina', city: 'Ballina', state: 'NSW', major: false },
    
    // VIC - Victoria
    { name: 'Flemington', city: 'Melbourne', state: 'VIC', major: true },
    { name: 'Caulfield', city: 'Melbourne', state: 'VIC', major: true },
    { name: 'Moonee Valley', city: 'Melbourne', state: 'VIC', major: true },
    { name: 'Sandown', city: 'Melbourne', state: 'VIC', major: true },
    { name: 'Sale', city: 'Sale', state: 'VIC', major: false },
    { name: 'Bendigo', city: 'Bendigo', state: 'VIC', major: false },
    { name: 'Ballarat', city: 'Ballarat', state: 'VIC', major: false },
    { name: 'Geelong', city: 'Geelong', state: 'VIC', major: false },
    { name: 'Warrnambool', city: 'Warrnambool', state: 'VIC', major: false },
    { name: 'Mildura', city: 'Mildura', state: 'VIC', major: false },
    { name: 'Wangaratta', city: 'Wangaratta', state: 'VIC', major: false },
    
    // QLD - Queensland
    { name: 'Eagle Farm', city: 'Brisbane', state: 'QLD', major: true },
    { name: 'Doomben', city: 'Brisbane', state: 'QLD', major: true },
    { name: 'Corbould Park', city: 'Sunshine Coast', state: 'QLD', major: false },
    { name: 'Gold Coast', city: 'Gold Coast', state: 'QLD', major: false },
    { name: 'Toowoomba', city: 'Toowoomba', state: 'QLD', major: false },
    { name: 'Bundaberg', city: 'Bundaberg', state: 'QLD', major: false },
    { name: 'Mackay', city: 'Mackay', state: 'QLD', major: false },
    { name: 'Townsville', city: 'Townsville', state: 'QLD', major: false },
    
    // SA - South Australia
    { name: 'Morphettville', city: 'Adelaide', state: 'SA', major: true },
    { name: 'Port Augusta', city: 'Port Augusta', state: 'SA', major: false },
    { name: 'Mount Gambier', city: 'Mount Gambier', state: 'SA', major: false },
    { name: 'Gawler', city: 'Gawler', state: 'SA', major: false },
    
    // WA - Western Australia
    { name: 'Ascot', city: 'Perth', state: 'WA', major: true },
    { name: 'Belmont Park', city: 'Perth', state: 'WA', major: true },
    { name: 'Northam', city: 'Northam', state: 'WA', major: false },
    { name: 'Bunbury', city: 'Bunbury', state: 'WA', major: false },
    
    // TAS - Tasmania
    { name: 'Elwick', city: 'Hobart', state: 'TAS', major: true },
    { name: 'Launceston', city: 'Launceston', state: 'TAS', major: false },
    { name: 'Devonport', city: 'Devonport', state: 'TAS', major: false },
    { name: 'Burnie', city: 'Burnie', state: 'TAS', major: false },
    
    // NT - Northern Territory
    { name: 'Darwin', city: 'Darwin', state: 'NT', major: true },
  ],
  
  UK: [
    { name: 'Ascot', city: 'Berkshire', region: 'South', major: true },
    { name: 'Cheltenham', city: 'Gloucestershire', region: 'South', major: true },
    { name: 'Newmarket', city: 'Suffolk', region: 'East', major: true },
    { name: 'York', city: 'North Yorkshire', region: 'North', major: true },
    { name: 'Epsom', city: 'Surrey', region: 'South', major: true },
    { name: 'Goodwood', city: 'West Sussex', region: 'South', major: true },
    { name: 'Doncaster', city: 'South Yorkshire', region: 'North', major: true },
    { name: 'Aintree', city: 'Liverpool', region: 'North', major: true },
    { name: 'Sandown', city: 'Surrey', region: 'South', major: false },
    { name: 'Kempton', city: 'Surrey', region: 'South', major: false },
    { name: 'Newcastle', city: 'Tyne and Wear', region: 'North', major: false },
    { name: 'Haydock', city: 'Merseyside', region: 'North', major: false },
  ],
  
  US: [
    { name: 'Churchill Downs', city: 'Louisville', state: 'Kentucky', major: true },
    { name: 'Santa Anita', city: 'Arcadia', state: 'California', major: true },
    { name: 'Belmont Park', city: 'Elmont', state: 'New York', major: true },
    { name: 'Saratoga', city: 'Saratoga Springs', state: 'New York', major: true },
    { name: 'Del Mar', city: 'Del Mar', state: 'California', major: true },
    { name: 'Gulfstream Park', city: 'Hallandale', state: 'Florida', major: true },
    { name: 'Keeneland', city: 'Lexington', state: 'Kentucky', major: true },
    { name: 'Pimlico', city: 'Baltimore', state: 'Maryland', major: true },
    { name: 'Oaklawn Park', city: 'Hot Springs', state: 'Arkansas', major: false },
    { name: 'Fair Grounds', city: 'New Orleans', state: 'Louisiana', major: false },
  ],
  
  HK: [
    { name: 'Sha Tin', city: 'New Territories', region: 'NT', major: true },
    { name: 'Happy Valley', city: 'Hong Kong Island', region: 'HK', major: true },
  ],
  
  JP: [
    { name: 'Tokyo', city: 'Tokyo', region: 'Kanto', major: true },
    { name: 'Nakayama', city: 'Chiba', region: 'Kanto', major: true },
    { name: 'Kyoto', city: 'Kyoto', region: 'Kansai', major: true },
    { name: 'Hanshin', city: 'Hyogo', region: 'Kansai', major: true },
    { name: 'Chukyo', city: 'Aichi', region: 'Chubu', major: true },
    { name: 'Fukushima', city: 'Fukushima', region: 'Tohoku', major: false },
    { name: 'Sapporo', city: 'Hokkaido', region: 'Hokkaido', major: false },
  ],
  
  FR: [
    { name: 'Longchamp', city: 'Paris', region: 'Île-de-France', major: true },
    { name: 'Chantilly', city: 'Chantilly', region: 'Hauts-de-France', major: true },
    { name: 'Deauville', city: 'Deauville', region: 'Normandy', major: true },
    { name: 'Saint-Cloud', city: 'Paris', region: 'Île-de-France', major: true },
    { name: 'Auteuil', city: 'Paris', region: 'Île-de-France', major: false },
  ],
  
  AE: [
    { name: 'Meydan', city: 'Dubai', region: 'Dubai', major: true },
    { name: 'Abu Dhabi', city: 'Abu Dhabi', region: 'Abu Dhabi', major: true },
  ],
  
  IE: [
    { name: 'The Curragh', city: 'Kildare', region: 'Leinster', major: true },
    { name: 'Leopardstown', city: 'Dublin', region: 'Leinster', major: true },
    { name: 'Punchestown', city: 'Kildare', region: 'Leinster', major: true },
    { name: 'Galway', city: 'Galway', region: 'Connacht', major: true },
    { name: 'Fairyhouse', city: 'Meath', region: 'Leinster', major: false },
  ],
};

// Helper function to get all tracks for a country
export const getTracksByCountry = (countryCode) => {
  return TRACKS_BY_COUNTRY[countryCode] || [];
};

// Helper function to get major tracks only
export const getMajorTracks = (countryCode) => {
  const tracks = TRACKS_BY_COUNTRY[countryCode] || [];
  return tracks.filter(track => track.major);
};

// Helper function to group Australian tracks by state
export const getAustralianTracksByState = () => {
  const tracks = TRACKS_BY_COUNTRY['AU'] || [];
  const grouped = {};
  
  tracks.forEach(track => {
    if (!grouped[track.state]) {
      grouped[track.state] = [];
    }
    grouped[track.state].push(track);
  });
  
  // Sort states in logical order
  const stateOrder = ['NSW', 'VIC', 'QLD', 'SA', 'WA', 'TAS', 'NT'];
  const sortedGrouped = {};
  stateOrder.forEach(state => {
    if (grouped[state]) {
      sortedGrouped[state] = grouped[state];
    }
  });
  
  return sortedGrouped;
};

// Helper function to get state full names
export const getStateFullName = (stateCode) => {
  const stateNames = {
    'NSW': 'New South Wales',
    'VIC': 'Victoria',
    'QLD': 'Queensland',
    'SA': 'South Australia',
    'WA': 'Western Australia',
    'TAS': 'Tasmania',
    'NT': 'Northern Territory'
  };
  return stateNames[stateCode] || stateCode;
};

// Helper function to search tracks across all countries
export const searchTracks = (query) => {
  const results = [];
  const lowerQuery = query.toLowerCase();
  
  Object.entries(TRACKS_BY_COUNTRY).forEach(([countryCode, tracks]) => {
    const country = RACING_COUNTRIES.find(c => c.code === countryCode);
    tracks.forEach(track => {
      if (track.name.toLowerCase().includes(lowerQuery)) {
        results.push({
          ...track,
          country: country.name,
          countryCode,
          flag: country.flag
        });
      }
    });
  });
  
  return results;
};
